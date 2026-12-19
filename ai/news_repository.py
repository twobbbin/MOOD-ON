from datetime import datetime
from email.utils import parsedate_to_datetime

from db_connection import get_db_connection
from news_crawler import search_news


def save_news(stock_code, stock_name, display=5):
    # 1. 네이버 뉴스 검색
    news_list = search_news(stock_name, display)

    conn = get_db_connection()
    cursor = conn.cursor()

    saved_count = 0
    skipped_count = 0

    try:
        for news in news_list:
            # 4. 발행일 변환
            published_at = parsedate_to_datetime(
                news["published_at"]
            ).replace(tzinfo=None)

            # 5. 뉴스 데이터 저장
            sql = """
                INSERT INTO news_articles (
                    stock_code,
                    title,
                    content,
                    url,
                    published_at
                )
                VALUES (%s, %s, %s, %s, %s)
                ON DUPLICATE KEY UPDATE article_id = article_id
            """

            values = (
                stock_code,
                news["title"],
                news["description"],
                news["url"],
                published_at
            )

            cursor.execute(sql, values)

            if cursor.rowcount == 1:
                saved_count += 1
            else:
                skipped_count += 1

        conn.commit()

        print(f"[OK] 뉴스 저장 완료: {saved_count}건")
        print(f"[SKIP] 중복 뉴스: {skipped_count}건")

    except Exception:
        conn.rollback()
        raise

    finally:
        cursor.close()
        conn.close()


if __name__ == "__main__":
    save_news("005930", "삼성전자", 5)