
<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=16324F&height=200&section=header&text=MOOD%20ON%3F&fontSize=65&fontColor=ffffff" width="100%"/>

### AI 기반 금융 뉴스 감성 분석 및 주가 시각화 서비스

AI-Powered Financial News Sentiment Analysis & Stock Market Visualization

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![LangChain](https://img.shields.io/badge/LangChain-1C3C3C?style=flat-square&logo=langchain&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini-8E75B2?style=flat-square&logo=googlegemini&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=flat-square&logo=springboot&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)

</div>

## 📌 Project Overview

MOOD ON?은 주식 시세와 금융 뉴스의 감성을 하나의 대시보드에서 확인할 수 있는 초보 투자자를 위한 AI 기반 금융 인사이트 플랫폼입니다.

LangChain과 Gemini API를 활용하여 종목별 뉴스의 관련성 및 감성을 분석하고, 뉴스 감성지수와 주가, KOSPI 지수의 변화 추이를 통합 시각화합니다.

금융 뉴스와 시장 데이터를 종합적으로 분석하여 초보 투자자가 시장 상황을 이해하고 투자 판단에 필요한 정보를 얻을 수 있도록 지원합니다.

| 항목 | 내용 |
| :--- | :--- |
| 팀명 | FinSight |
| 프로젝트명 | MOOD ON? |
| 개발 기간 | 2026.10.29 ~ 2026.11.20 (약 4주) |
| 개발 인원 | 4명 |
| 프로젝트 유형 | 금융 정보 분석 웹 서비스 |
| 담당 역할 | AI 분석 파이프라인 및 AI API 개발 |

<p align="center">
  <img src="./readme_assets/main-dashboard.png" width="100%" alt="MOOD ON Main Dashboard"/>
</p>

<br>

## 👩‍💻 My Role

### AI Analysis Pipeline

- NAVER News API 기반 종목별 금융 뉴스 수집
- 뉴스 URL 기반 중복 제거 및 관련성 필터링
- LangChain과 Gemini API 기반 뉴스 감성 분류
- 긍정·중립·부정 감성 분석 및 핵심 내용 3줄 요약
- 종목별 일간 감성 통계 생성
- 뉴스 수집 및 분석 스케줄러 구현
- 외부 AI API 요청 제한 및 재시도 처리

### AI Backend Development

- FastAPI 기반 AI 분석 REST API 구현
- 백그라운드 분석 작업 및 Job ID 기반 상태 조회 기능 구현
- 동일 종목에 대한 중복 분석 요청 방지
- 트랜잭션 기반 분석 결과 저장 및 상태 관리
- 종목별 감성 통계 및 뉴스 요약 조회 API 구현
- 주가 방향 분석 및 AI 종합 분석 결과 제공

### System Integration

- Spring Boot와 FastAPI 간 REST API 연동
- 종목 수익률 및 KOSPI 비교 데이터 연계
- 프론트엔드 대시보드 분석 데이터 연동
- API 응답 및 데이터 전달 과정 검증

<br>

## 🛠️ Tech Stack

| Category | Technologies |
| :--- | :--- |
| Backend | Java 21, Spring Boot 3, Spring Data JPA |
| AI Backend | Python, FastAPI, Uvicorn |
| AI Agent / LLM | LangChain, Gemini API |
| Frontend | React, TypeScript, Vite, Tailwind CSS |
| Database | MySQL |
| Authentication | Spring Security, JWT |
| Communication | REST API, JSON |
| External API | NAVER API HUB (News Search API), KIS Open API |
| Version Control | Git, GitHub |

<br>

## 💻 Key Features

### 01. Main Dashboard

주식 시세, 뉴스 감성 분석 및 AI 종합 분석 결과를
하나의 대시보드에서 확인할 수 있습니다.

초보 투자자가 금융 정보와 시장 흐름을 쉽게 파악할 수 있도록
주요 분석 기능을 통합하여 제공합니다.

<p align="center">
  <img src="./readme_assets/main-dashboard.gif" width="100%" alt="Main Dashboard Demo"/>
</p>

<br>

### 02. Daily Stock Term

초보 투자자의 금융 지식 향상을 위해
날짜에 따라 주식 용어와 용어의 정의를 제공합니다.

- 날짜 기반 주식 용어 제공
- 주식 및 투자 관련 기초 개념 학습 지원

<p align="center">
  <img src="./readme_assets/daily-stock-term.gif" width="100%" alt="Daily Stock Term"/>
</p>

<br>

### 03. Stock Selector & Overview

퀵 셀렉터를 통해 주요 5개 종목을 선택하고,
선택한 종목의 주요 금융 정보를 확인할 수 있습니다.

- 삼성전자, 삼성전기, SK하이닉스, 현대차, NAVER
- 종목별 현재가 및 등락률 조회
- 선택 종목에 따른 대시보드 데이터 갱신

<p align="center">
  <img src="./readme_assets/stock-overview.gif" width="100%" alt="Stock Selector and Overview"/>
</p>

<br>

### 04. Multi-Metric Chart

최근 7일간의 뉴스 감성지수, 주가 및 KOSPI 지수를
하나의 차트에서 비교할 수 있습니다.

- 일자별 뉴스 감성지수 시각화
- 종목별 주가 변화 추이 시각화
- KOSPI 지수 오버레이
- 마우스 오버 시 날짜별 상세 데이터 제공

<p align="center">
  <img src="./readme_assets/multi-metric-chart.gif" width="100%" alt="Multi-Metric Chart"/>
</p>

<br>

### 05. News Sentiment & Summary

LangChain과 Gemini API를 활용하여 종목별 금융 뉴스의
관련성과 감성을 분석하고 핵심 내용을 요약합니다.

- 종목과 관련 없는 뉴스 필터링
- 긍정·중립·부정 감성 분류
- 종목별 감성 점수 및 감성 비율 시각화
- 뉴스 핵심 내용 3줄 요약
- 뉴스 원문 바로가기

<p align="center">
  <img src="./readme_assets/news-analysis.gif" width="100%" alt="News Sentiment and Summary"/>
</p>

<br>

### 06. AI Market Analysis & Guide

뉴스 감성 분석 결과와 시장 데이터를 종합하여
선택한 종목의 시장 상황 및 AI 분석 결과를 제공합니다.

- 종목별 주요 호재 및 악재 분석
- 종목 수익률과 KOSPI 수익률 비교
- 시장 대비 상대수익률 분석
- AI 기반 종합 분석 결론
- 시장 상황에 따른 투자 대응 가이드

<p align="center">
  <img src="./readme_assets/final-conclusion.png" width="100%" alt="AI Market Analysis and Guide"/>
</p>

<br>

## 🏗️ System Architecture

<p align="center">
  <img src="./readme_assets/system-architecture.png" width="100%" alt="System Architecture"/>
</p>

- **Presentation Tier** : React 기반 금융 정보 대시보드
- **Application Tier** : Spring Boot 기반 사용자 인증 및 금융 데이터 관리
- **AI Service Tier** : FastAPI 기반 뉴스 수집 및 AI 분석 서비스
- **Data Layer** : MySQL 기반 금융 및 분석 데이터 저장
- **External API** : NAVER News API, KIS Open API, Gemini API

Spring Boot는 사용자 인증 및 금융 데이터 관리를 담당하며,
FastAPI는 뉴스 수집과 AI 분석을 담당합니다.

서비스별 역할을 분리하고 REST API를 통해 연동하여
금융 데이터 처리와 AI 분석 기능을 독립적으로 관리할 수 있도록 구성했습니다.

<br>

## 🤖 AI Agent Pipeline

<p align="center">
  <img src="./readme_assets/ai-pipeline.png" width="100%" alt="AI Agent Pipeline"/>
</p>

| Stage | Description | Source Code |
| :--- | :--- | :--- |
| 01. News Collection | 종목별 뉴스 자동 수집, URL 중복 제거 및 분석 대기 상태 저장 | [`pipeline.py`](./ai/pipeline.py) |
| 02. AI Sentiment Analysis | 관련성 판단, 감성 분류, 3줄 요약 및 예외 처리 | [`sentiment_agent.py`](./ai/sentiment_agent.py) |
| 03. Storage & Aggregation | 트랜잭션 기반 결과 저장 및 일간 감성 통계 생성 | [`analysis_repo.py`](./ai/analysis_repo.py) |
| 04. AI Market Analysis | 분석 뉴스와 시장 데이터를 결합한 종합 분석 및 대응 가이드 생성 | [`final_conclusion_agent.py`](./ai/final_conclusion_agent.py) |

### Sentiment Score

최근 7일간 긍정·중립·부정으로 분류된 뉴스 데이터를 기반으로
종목별 감성 점수를 0~100 범위로 산출합니다.

**감성 점수 산출 공식**

> Sentiment Score = (P + 0.5 × N) / T × 100

| Variable | Description |
| :--- | :--- |
| P (Positive) | 긍정 뉴스 수 |
| N (Neutral) | 중립 뉴스 수 |
| T (Total) | 전체 유효 분석 완료 뉴스 수 |

긍정 뉴스에는 1점, 중립 뉴스에는 0.5점,
부정 뉴스에는 0점을 부여한 뒤 전체 뉴스 수를 기준으로 환산합니다.

산출된 감성 점수는 정수로 반올림하여 제공합니다.

**감성 분류 기준**

| Score | Sentiment |
| :--- | :--- |
| 70 ~ 100 | 긍정 (Positive) |
| 40 ~ 69 | 중립 (Neutral) |
| 0 ~ 39 | 부정 (Negative) |

**산출 예시**

| Category | Count |
| :--- | ---: |
| Positive | 12 |
| Neutral | 6 |
| Negative | 2 |
| Total | 20 |

> (12 + 0.5 × 6) / 20 × 100 = 75

감성 점수는 75점이며, 긍정(Positive)으로 분류됩니다.

분석 대상 뉴스가 없는 경우에는 감성 점수를 임의로 생성하지 않고
분석 데이터 없음 상태로 처리합니다.

감성 점수 및 분류 기준은 프로젝트에서 정의한 지표이며,
검증된 주가 예측 지표를 의미하지 않습니다.

**Related Source Code**

- [`ai_api.py`](./ai/ai_api.py) — 최근 7일 감성 점수 및 감성 비율 산출
- [`daily_sentiment_repository.py`](./ai/daily_sentiment_repository.py) — 일간 감성 통계 생성

<br>

## ⚙️ Technical Highlights

### 01. Asynchronous Analysis & Job Management

AI 분석 요청에 따른 응답 지연을 줄이기 위해
백그라운드 기반 분석 작업 구조를 구현했습니다.

- FastAPI BackgroundTasks 기반 분석 작업 처리
- Job ID 기반 분석 진행 상태 조회
- PENDING, RUNNING, COMPLETED, FAILED 작업 상태 관리
- MySQL advisory lock을 활용한 API 및 정기 스케줄러 간 동일 종목 중복 실행 방지
- 중복 분석 요청 시 HTTP 409 응답 반환

작업 상태는 MySQL analysis_jobs 테이블에 저장합니다. FastAPI 프로세스 재시작 후에도 조회할 수 있으며, 중단된 실행은 재요청이 필요한 실패 상태로 처리합니다. BackgroundTasks는 실행 재개를 보장하는 분산 작업 큐가 아닙니다.

**Related Source Code**

- [`ai_api.py`](./ai/ai_api.py) — 백그라운드 작업 실행 및 상태 API
- [`analysis_jobs.py`](./ai/analysis_jobs.py) — MySQL 작업 상태 및 중복 실행 제어
- [`pipeline.py`](./ai/pipeline.py) — 뉴스 수집 및 분석 파이프라인

<br>

### 02. API Rate Limit Handling

외부 AI API의 요청 제한으로 인해
뉴스 분석 파이프라인이 중단되는 문제를 고려했습니다.

- Gemini API 요청 간 최소 6초 간격 유지
- HTTP 429 오류 발생 시 최대 3회 재시도
- 재시도 소진 시 뉴스의 PENDING 상태 유지
- 이후 파이프라인 실행 시 미처리 뉴스 재분석 가능

**Related Source Code**

- [`sentiment_agent.py`](./ai/sentiment_agent.py) — AI 감성 분석 및 API 호출
- [`analyze_db_news.py`](./ai/analyze_db_news.py) — 분석 예외 및 상태 처리
- [`news_scheduler.py`](./ai/news_scheduler.py) — 주기적 뉴스 수집 및 분석

<br>

### 03. Data Integrity & Status Management

뉴스 분석 과정에서 발생할 수 있는 데이터 불일치 및
중복 처리를 방지하기 위해 상태 기반 관리 구조를 적용했습니다.

| Status | Description |
| :--- | :--- |
| PENDING | 뉴스 수집 완료 및 분석 대기 |
| DONE | 관련성 판단, 감성 분석 및 결과 저장 완료 |
| IRRELEVANT | 해당 종목과 관련 없는 뉴스 |
| FAILED | 뉴스 분석 처리 실패 |

- 뉴스 URL 기반 중복 수집 방지
- 분석 대기 상태의 뉴스만 조회하여 처리
- 분석 결과 저장 및 DONE 상태 변경을 동일 트랜잭션으로 처리
- 데이터 저장 실패 시 Rollback을 통한 정합성 유지
- 분석 완료 데이터를 기반으로 감성 통계 생성

**Related Source Code**

- [`news_repository.py`](./ai/news_repository.py) — 뉴스 중복 확인 및 저장
- [`relevance.py`](./ai/relevance.py) — AI 분석 응답 검증 및 관련성 처리
- [`analysis_repo.py`](./ai/analysis_repo.py) — 트랜잭션 및 분석 상태 관리

<br>

### 04. Market Data Integration

뉴스 감성 분석 결과만으로 시장 상황을 판단하는 한계를 보완하기 위해
실제 금융 데이터를 AI 분석 과정에 연계했습니다.

- Spring Boot와 FastAPI 간 REST API 연동
- KIS Open API 기반 종목 주가 및 KOSPI 데이터 활용
- 동일 거래일 기준 종목 및 시장 수익률 비교
- 시장 대비 상대수익률 산출
- 최근 7일간의 분석 뉴스와 시장 비교 데이터 결합
- Gemini API 기반 종합 분석 및 대응 가이드 생성

**상대수익률 산출 공식**

> Relative Return = Stock Return − KOSPI Return

| Variable | Description |
| :--- | :--- |
| Stock Return | 분석 기간의 종목 수익률 (%) |
| KOSPI Return | 동일 기간의 KOSPI 수익률 (%) |
| Relative Return | 시장 대비 상대수익률 (%p) |

**산출 예시**

| Category | Return |
| :--- | ---: |
| Stock Return | -8.61% |
| KOSPI Return | -13.56% |
| Relative Return | +4.95%p |

> -8.61 − (-13.56) = +4.95%p

종목의 절대수익률은 하락했지만,
KOSPI 대비 상대적으로 양호한 흐름을 보인 사례입니다.

상대수익률을 활용하여 개별 종목의 수익률뿐만 아니라
시장 전체의 움직임을 함께 고려할 수 있도록 구성했습니다.

**Related Source Code**

- [`ai_api.py`](./ai/ai_api.py) — 시장 데이터 조회 및 AI API 연동
- [`final_conclusion_agent.py`](./ai/final_conclusion_agent.py) — 뉴스 및 시장 데이터 기반 종합 분석

<br>

## 🗄️ ERD

<p align="center">
  <img src="./readme_assets/erd.png" width="90%" alt="Entity Relationship Diagram"/>
</p>

<br>

## 🔌 AI API Specification

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/ai/health` | AI 서버 상태 확인 |
| POST | `/api/ai/analyze/{stock_code}` | 종목별 뉴스 분석 요청 |
| GET | `/api/ai/jobs/{job_id}` | 분석 작업 상태 조회 |
| GET | `/api/ai/prediction/{stock_code}` | 주가 방향 분석 |
| GET | `/api/ai/news-summary/{stock_code}` | 뉴스 요약 조회 |
| GET | `/api/ai/sentiment-stats/{stock_code}` | 종목별 감성 점수 및 비율 조회 |
| GET | `/api/ai/final-conclusion/{stock_code}` | 종목별 AI 종합 분석 |
| GET | `/api/terms/today` | 오늘의 주식 용어 조회 |

FastAPI 실행 후 Swagger UI를 통해 API 명세 및 응답 결과를 확인할 수 있습니다.

- Swagger UI : http://localhost:8001/docs
- ReDoc : http://localhost:8001/redoc

<br>

## 📂 Project Structure

```text
MOOD-ON/
├── ai/                  # FastAPI 및 AI 분석 서비스
├── backend/             # Spring Boot REST API
├── frontend/            # React 웹 대시보드
├── readme_assets/       # 아키텍처 및 시연 자료
└── README.md
```

### AI Service

```text
ai/
├── ai_api.py                     # FastAPI REST API
├── pipeline.py                   # 뉴스 수집 및 분석 파이프라인
├── news_scheduler.py             # 자동 뉴스 수집 스케줄러
├── sentiment_agent.py            # 뉴스 관련성 및 감성 분석
├── analyze_db_news.py            # DB 기반 뉴스 분석 처리
├── relevance.py                  # 관련성 판단 및 응답 검증
├── final_conclusion_agent.py     # AI 종합 분석
├── news_repository.py            # 뉴스 데이터 저장
├── analysis_repo.py              # 분석 결과 및 상태 관리
└── daily_sentiment_repository.py # 일간 감성 통계 관리
```

<br>

## 🚀 Getting Started

<details>
<summary><b>프로젝트 설치 및 실행 방법</b></summary>

### Prerequisites

- Java 21
- Node.js 및 npm (프로젝트의 Vite 버전과 호환되는 버전)
- Python 3.10+
- MySQL
- Google Gemini API Key
- NAVER News API Key
- KIS Open API Key

### 01. Database Setup

MySQL 서버를 실행하고 신규 DB는 아래 스키마를 적용합니다.

```sql
source db/schema.sql;
```

기존 DB는 서비스와 스케줄러를 중지하고 백업한 후,
[`db/migrations/001_analysis_integrity.sql`](./db/migrations/001_analysis_integrity.sql)을 **한 번** 적용합니다.
기존 분석 결과의 기사별 중복 행을 먼저 확인하고, 이미 제약조건이 존재하면 해당 ALTER문을 생략합니다.
기존 DB에서 URL 및 종목/날짜 유일 제약조건이 있는지도 확인합니다.

### 02. Environment Variables

[`ai/.env.example`](./ai/.env.example)을 `ai/.env`로 복사하고
실제 DB 계정 및 API 인증 정보를 로컬에서 설정합니다.
Spring Boot는 프로젝트 루트 또는 backend 디렉터리에서 실행할 때 같은 설정 파일을 읽습니다.
JWT_SECRET은 충분히 긴 무작위 값(32바이트 이상)으로 설정합니다.
환경변수로 직접 전달하는 것도 가능합니다.

기존 공개 커밋에 포함된 KIS 키, JWT 서명키 및 DB 비밀번호는 노출된 것으로 취급하여
폐기하거나 변경해야 합니다. 설정 파일에서 삭제하더라도 Git 기록에 남을 수 있습니다.
신규 인증 정보 및 실제 .env 파일은 커밋하지 마세요.

### 03. AI Server

Python 가상환경을 생성하고 필요한 라이브러리를 설치합니다.

```powershell
cd ai

py -3.10 -m venv .venv
.\.venv\Scripts\Activate.ps1

python -m pip install --upgrade pip
python -m pip install fastapi "uvicorn[standard]" python-dotenv mysql-connector-python requests langchain-google-genai
```

FastAPI 서버를 실행합니다.

```powershell
python -m uvicorn ai_api:app --host 0.0.0.0 --port 8001
```

### 04. Spring Boot Backend

프로젝트 루트 디렉터리에서 별도의 터미널을 실행합니다.

```powershell
cd backend
.\gradlew.bat bootRun
```

### 05. Frontend

프로젝트 루트 디렉터리에서 별도의 터미널을 실행합니다.

```powershell
cd frontend
npm install
npm run dev
```

### 06. News Collection & Scheduler

초기 뉴스 데이터를 수집하거나 최신 뉴스 데이터를
갱신하기 위해 뉴스 분석 파이프라인을 실행합니다.

```powershell
cd ai
.\.venv\Scripts\Activate.ps1

python pipeline.py
```

자동 뉴스 수집 및 분석을 실행하려면
별도의 터미널에서 스케줄러를 실행합니다.

```powershell
cd ai
.\.venv\Scripts\Activate.ps1

python news_scheduler.py
```

일회성 스케줄러 실행은 다음 명령어를 사용합니다.

```powershell
python news_scheduler.py --once
```

뉴스 수집 주기는 `NEWS_CRAWL_INTERVAL_HOURS` 환경변수로
설정할 수 있으며, 기본값은 2시간입니다.

### Server Configuration

| Service | Address |
| :--- | :--- |
| Frontend | http://localhost:3000 |
| Spring Boot | http://localhost:8080 |
| FastAPI | http://localhost:8001 |
| FastAPI Swagger UI | http://localhost:8001/docs |

### Notes

- MySQL 서버를 먼저 실행해야 합니다.
- FastAPI, Spring Boot, React는 각각 별도의 터미널에서 실행합니다.
- 뉴스 스케줄러를 사용하는 경우 별도의 터미널에서 실행합니다.
- Spring Boot와 FastAPI 모두 MySQL 연결이 필요합니다.
- Spring Boot의 AI 서버 연결 포트를 FastAPI 실행 포트와 일치시켜야 합니다.
- `AiAnalysisController`와 `SentimentAiClientService`의 AI 서버 주소 설정을 확인해야 합니다.
- KIS Open API URL 및 인증 정보에 불필요한 공백이 포함되지 않도록 주의합니다.
- 전체 데이터베이스 스키마는 별도로 준비해야 합니다.

</details>

<br>

---

> 본 프로젝트는 교육 및 금융 정보 분석을 목적으로 개발되었습니다.
> AI 분석 결과와 감성 점수는 투자 판단을 보조하기 위한 참고 정보이며,
> 주가 예측의 정확성이나 투자 수익을 보장하지 않습니다.

<img src="https://capsule-render.vercel.app/api?type=waving&color=16324F&height=100&section=footer" width="100%"/>

### 안정성 및 오류 처리

- Spring Boot → FastAPI 서버 주소는 `FASTAPI_BASE_URL`로 통일합니다. 성공 상태(202 등)와 클라이언트 오류(404/409 등)는 유지하며, AI 서버 오류는 502, 연결 실패는 503으로 반환합니다.
- 주가·KOSPI·AI 분석의 미수집 데이터는 예시 값으로 대체하지 않습니다. DB에 저장된 시세는 저장 시각을 표시하고, 통합 차트는 최근 7거래일 중 세 지표가 모두 관측된 날만 표시합니다.
- 감성 분석은 기사별 결과를 트랜잭션으로 저장하고, DB의 AUTO_INCREMENT 및 유일 제약조건을 활용합니다.
- 정기 및 수동 분석은 동일한 MySQL advisory lock을 사용합니다. 별도의 분산 작업 큐는 도입하지 않았습니다.
