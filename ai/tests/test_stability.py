"""Offline regression tests. No DB or external API calls."""
import os
import sys
import unittest
from pathlib import Path
from unittest.mock import Mock, patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
# Only a placeholder for LLM client construction; no request is executed.
os.environ.setdefault("GOOGLE_API_KEY", "offline-test-placeholder")

import analysis_jobs
import pipeline
import ai_api
from fastapi.testclient import TestClient


class StabilityTests(unittest.TestCase):
    def test_scheduler_and_manual_lock_exclusive(self):
        connection = Mock()
        cursor = connection.cursor.return_value
        cursor.fetchone.return_value = (0,)
        with patch.object(analysis_jobs, "get_db_connection", return_value=connection):
            with self.assertRaises(analysis_jobs.AnalysisBusy):
                with analysis_jobs.stock_analysis_lock("005930"):
                    self.fail("busy lock must not allow pipeline execution")
        connection.close.assert_called_once()

    def test_lock_released_on_exception(self):
        connection = Mock()
        cursor = connection.cursor.return_value
        cursor.fetchone.side_effect = [(1,), (1,)]
        with patch.object(analysis_jobs, "get_db_connection", return_value=connection):
            with self.assertRaises(RuntimeError):
                with analysis_jobs.stock_analysis_lock("005930"):
                    raise RuntimeError("test")
        self.assertIn("RELEASE_LOCK", cursor.execute.call_args.args[0])
        connection.close.assert_called_once()

    def test_failed_batch_does_not_stop_remaining_articles(self):
        with patch.object(pipeline, "save_news"), \
             patch.object(pipeline, "analyze_saved_news", side_effect=[(0, 5), (2, 0), (0, 0)]) as analyze, \
             patch.object(pipeline, "update_all_daily_sentiments") as aggregate:
            pipeline.run_locked_pipeline("005930", "Samsung")
        self.assertEqual(analyze.call_count, 3)
        aggregate.assert_called_once_with("005930")

    def test_unknown_job_returns_404(self):
        with patch.object(ai_api, "get_job", return_value=None):
            self.assertEqual(TestClient(ai_api.app).get("/api/ai/jobs/unknown").status_code, 404)

    def test_duplicate_request_returns_409(self):
        connection = Mock()
        connection.cursor.return_value.fetchone.return_value = {"stock_code": "005930", "stock_name": "Samsung"}
        with patch.object(ai_api, "get_db_connection", return_value=connection), \
             patch.object(ai_api, "create_job", side_effect=analysis_jobs.AnalysisBusy("busy")):
            self.assertEqual(TestClient(ai_api.app).post("/api/ai/analyze/005930").status_code, 409)

    def test_job_request_returns_202(self):
        connection = Mock()
        connection.cursor.return_value.fetchone.return_value = {"stock_code": "005930", "stock_name": "Samsung"}
        with patch.object(ai_api, "get_db_connection", return_value=connection), \
             patch.object(ai_api, "create_job", return_value="test-job"), \
             patch.object(ai_api, "execute_analysis") as run:
            response = TestClient(ai_api.app).post("/api/ai/analyze/005930")
        self.assertEqual(response.status_code, 202)
        self.assertEqual(response.json()["job_id"], "test-job")
        run.assert_called_once_with("test-job", "005930", "Samsung")


if __name__ == "__main__":
    unittest.main()
