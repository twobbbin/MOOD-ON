"""Durable job status and a cross-process, per-stock MySQL advisory lock."""
from contextlib import contextmanager
from uuid import uuid4

from db_connection import get_db_connection


class AnalysisBusy(Exception):
    pass


def lock_name(stock_code):
    return f"moodon:analysis:{stock_code}"


@contextmanager
def stock_analysis_lock(stock_code):
    conn = get_db_connection()
    cursor = conn.cursor()
    acquired = False
    try:
        cursor.execute("SELECT GET_LOCK(%s, 0)", (lock_name(stock_code),))
        acquired = cursor.fetchone()[0] == 1
        if not acquired:
            raise AnalysisBusy("해당 종목은 이미 분석 중입니다.")
        yield
    finally:
        try:
            if acquired:
                cursor.execute("SELECT RELEASE_LOCK(%s)", (lock_name(stock_code),))
                cursor.fetchone()
        finally:
            cursor.close()
            conn.close()


def _expire_abandoned(cursor, stock_code):
    # A running job always owns the advisory lock until its terminal status is saved.
    # A queued job has five minutes to start; this also recovers interrupted API processes.
    cursor.execute("""
        UPDATE analysis_jobs SET status='failed', completed_at=NOW(),
            error='분석 작업이 중단되어 다시 요청해야 합니다.'
        WHERE stock_code=%s AND (
            (status='pending' AND created_at < NOW() - INTERVAL 5 MINUTE)
            OR (status='running' AND IS_FREE_LOCK(%s)=1)
        )
    """, (stock_code, lock_name(stock_code)))


def ensure_no_queued_job(stock_code):
    """Scheduler skips a stock already reserved by the API; call while holding its lock."""
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        conn.start_transaction()
        cursor.execute("SELECT stock_code FROM stocks WHERE stock_code=%s FOR UPDATE", (stock_code,))
        cursor.fetchone()
        _expire_abandoned(cursor, stock_code)
        cursor.execute("""
            SELECT job_id FROM analysis_jobs
            WHERE stock_code=%s AND status='pending' LIMIT 1
        """, (stock_code,))
        queued = cursor.fetchone() is not None
        conn.commit()
        if queued:
            raise AnalysisBusy("API 분석이 대기 중입니다.")
    except Exception:
        conn.rollback()
        raise
    finally:
        cursor.close()
        conn.close()


def create_job(stock_code, stock_name):
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        conn.start_transaction()
        cursor.execute("SELECT stock_code FROM stocks WHERE stock_code=%s FOR UPDATE", (stock_code,))
        if cursor.fetchone() is None:
            raise ValueError("등록되지 않은 종목입니다.")
        _expire_abandoned(cursor, stock_code)
        cursor.execute("""
            SELECT job_id FROM analysis_jobs
            WHERE stock_code=%s AND status IN ('pending','running') LIMIT 1
        """, (stock_code,))
        if cursor.fetchone() is not None:
            raise AnalysisBusy("해당 종목은 이미 분석 중입니다.")
        cursor.execute("SELECT IS_FREE_LOCK(%s)", (lock_name(stock_code),))
        if cursor.fetchone()[0] != 1:
            raise AnalysisBusy("해당 종목은 이미 분석 중입니다.")
        job_id = str(uuid4())
        cursor.execute("""
            INSERT INTO analysis_jobs (job_id, stock_code, stock_name, status)
            VALUES (%s,%s,%s,'pending')
        """, (job_id, stock_code, stock_name))
        conn.commit()
        return job_id
    except Exception:
        conn.rollback()
        raise
    finally:
        cursor.close()
        conn.close()


def update_job(job_id, status, error=None):
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        if status == 'running':
            cursor.execute("""
                UPDATE analysis_jobs SET status='running', started_at=NOW()
                WHERE job_id=%s AND status='pending'
            """, (job_id,))
        elif status in ('completed', 'failed'):
            cursor.execute("""
                UPDATE analysis_jobs SET status=%s, completed_at=NOW(), error=%s
                WHERE job_id=%s AND status IN ('pending','running')
            """, (status, error, job_id))
        else:
            raise ValueError("Invalid job status")
        updated = cursor.rowcount == 1
        conn.commit()
        return updated
    except Exception:
        conn.rollback()
        raise
    finally:
        cursor.close()
        conn.close()


def get_job(job_id):
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    try:
        cursor.execute("SELECT stock_code FROM analysis_jobs WHERE job_id=%s", (job_id,))
        row = cursor.fetchone()
        if row is None:
            return None
        _expire_abandoned(cursor, row['stock_code'])
        cursor.execute("SELECT * FROM analysis_jobs WHERE job_id=%s", (job_id,))
        job = cursor.fetchone()
        conn.commit()
        return job
    except Exception:
        conn.rollback()
        raise
    finally:
        cursor.close()
        conn.close()
