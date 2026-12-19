-- Run once on existing DB after taking a backup and stopping both servers/scheduler.
-- If duplicate article_id rows exist, the UNIQUE constraint fails; resolve them manually.
USE mood_on_db;
ALTER TABLE news_articles MODIFY article_id BIGINT NOT NULL AUTO_INCREMENT;
ALTER TABLE news_sentiments MODIFY sentiment_id BIGINT NOT NULL AUTO_INCREMENT;
ALTER TABLE stock_daily_sentiment MODIFY daily_id BIGINT NOT NULL AUTO_INCREMENT;
ALTER TABLE news_sentiments ADD UNIQUE KEY uq_sentiment_article (article_id);
-- Persistent AI analysis status (FastAPI BackgroundTasks)
CREATE TABLE IF NOT EXISTS analysis_jobs (
  job_id CHAR(36) NOT NULL PRIMARY KEY,
  stock_code VARCHAR(10) NOT NULL,
  stock_name VARCHAR(100) NOT NULL,
  status VARCHAR(20) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  started_at DATETIME NULL,
  completed_at DATETIME NULL,
  error VARCHAR(255) NULL,
  KEY idx_analysis_jobs_stock_status (stock_code, status),
  CONSTRAINT fk_analysis_job_stock FOREIGN KEY (stock_code) REFERENCES stocks(stock_code) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
