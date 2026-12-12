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

MOOD ON?은 주식 시세와 금융 뉴스의 감성을
하나의 대시보드에서 확인할 수 있는 초보 투자자를 위한 AI 기반 금융 인사이트 플랫폼 입니다.

LangChain과 Gemini API를 활용하여 종목별 뉴스의 관련성 및 감성을 분석하고,
뉴스 감성지수와 주가, KOSPI 지수의 변화 추이를 통합 시각화합니다.

| 항목 | 내용 |
| :--- | :--- |
| 팀명 | FinSight |
| 프로젝트명 | MOOD ON? |
| 개발 기간 | 4주 |
| 개발 인원 | 4명 |
| 프로젝트 유형 | 금융 정보 분석 웹 서비스 |
| 담당 역할 | AI 분석 파이프라인 및 AI API 개발 |

<p align="center">
  <img src="./readme_assets/main-dashboard.png" width="100%"/>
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

### AI Backend Development

- FastAPI 기반 AI 분석 REST API 구현
- 백그라운드 분석 작업 및 상태 조회 기능 구현
- 분석 결과 MySQL 저장 및 조회
- 종목별 주가 방향 분석 및 종합 분석 결과 제공

### System Integration

- Spring Boot와 FastAPI 간 서비스 연동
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
| External API | NAVER News API, KIS Open API |
| Version Control | Git, GitHub |

<br>

## 💻 Key Features

### 01. Main Dashboard

주식 시세, 뉴스 감성 분석 및 AI 종합 분석 결과를
하나의 대시보드에서 확인할 수 있습니다.

초보 투자자가 금융 정보와 시장 흐름을 쉽게 파악할 수 있도록
주요 분석 기능을 통합하여 제공합니다.

<p align="center">
  <img src="./readme_assets/main-dashboard.gif" width="100%"/>
</p>

<br>

### 02. Daily Stock Term

초보 투자자의 금융 지식 향상을 위해
매일 새로운 주식 용어와 용어의 정의를 제공합니다.

- 날짜 기반 주식 용어 제공
- 주식 및 투자 관련 기초 개념 학습 지원

<p align="center">
  <img src="./readme_assets/daily-stock-term.gif" width="100%"/>
</p>

<br>

### 03. Stock Selector & Overview

퀵 셀렉터를 통해 주요 5개 종목을 선택하고,
선택한 종목의 주요 금융 정보를 확인할 수 있습니다.

- 삼성전자, 삼성전기, SK하이닉스, 현대차, NAVER
- 종목별 현재가 및 등락률 조회
- 선택 종목에 따른 대시보드 데이터 갱신

<p align="center">
  <img src="./readme_assets/stock-overview.gif" width="100%"/>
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
  <img src="./readme_assets/multi-metric-chart.gif" width="100%"/>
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
  <img src="./readme_assets/news-analysis.gif" width="100%"/>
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
  <img src="./readme_assets/final-conclusion.png" width="100%"/>
</p>

<br>

## 🏗️ System Architecture

<p align="center">
  <img src="./readme_assets/system-architecture.png" width="100%"/>
</p>

- **Presentation Tier** : React 기반 금융 정보 대시보드
- **Application Tier** : Spring Boot 기반 사용자 및 금융 데이터 관리
- **AI Service Tier** : FastAPI 기반 뉴스 수집 및 AI 분석
- **Data Layer** : MySQL 기반 금융 및 분석 데이터 저장
- **External API** : NAVER News, KIS Open API, Gemini API

<br>

## 🤖 AI Agent Pipeline

<p align="center">
  <img src="./readme_assets/ai-pipeline.png" width="100%"/>
</p>

| Step | Description |
| :--- | :--- |
| News Collection | 종목별 금융 뉴스 수집 |
| Deduplication | 뉴스 URL 기반 중복 제거 |
| Relevance Filtering | 종목과 뉴스 간 관련성 판별 |
| Sentiment Analysis | 긍정·중립·부정 감성 분류 |
| Summarization | 뉴스 핵심 내용 3줄 요약 |
| Data Storage | MySQL 분석 결과 저장 |
| Aggregation | 종목별 일간 감성 통계 생성 |
| Service Integration | REST API 기반 분석 결과 제공 |

<br>

## 🗄️ ERD

<p align="center">
  <img src="./readme_assets/erd.png" width="90%"/>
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
| GET | `/api/ai/final-conclusion/{stock_code}` | 종목별 종합 분석 |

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

<br>

## 🚀 Getting Started

<details>
<summary><b>프로젝트 설치 및 실행 방법</b></summary>

### Prerequisites

- Java 21
- Node.js 및 npm (Vite 8 실행 지원 버전)
- Python 3.10+
- MySQL
- Google Gemini API Key
- NAVER News API Key
- KIS Open API Key (시세 연동 시 필요)

### 01. Database Setup

데이터베이스 및 테이블을 생성한 뒤 초기 종목 데이터를 삽입합니다.

```sql
source backend/insert_stocks.sql;
```

해당 SQL 파일은 초기 종목 데이터 삽입용이며,
전체 데이터베이스 스키마를 생성하지 않습니다.

### 02. Environment Variables

`ai/.env` 파일을 생성하고 환경변수를 설정합니다.

```dotenv
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_NAME=your_db_name

GOOGLE_API_KEY=your_google_gemini_api_key
NAVER_CLIENT_ID=your_naver_client_id
NAVER_CLIENT_SECRET=your_naver_client_secret

SPRING_BOOT_URL=http://127.0.0.1:8080
```

Spring Boot의 데이터베이스 접속 정보와
한국투자증권 API Key도 실행 환경에 맞게 설정합니다.

실제 API Key 및 비밀번호는 Git에 커밋하지 않습니다.

### 03. AI Server

```powershell
cd ai
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install fastapi "uvicorn[standard]" python-dotenv mysql-connector-python requests langchain-google-genai
```

### 04. Spring Boot Backend

```powershell
cd backend
.\gradlew.bat bootRun
```

### 05. Frontend

```powershell
cd frontend
npm install
npm run dev
```

### Server Configuration

| Service | Address |
| :--- | :--- |
| Frontend | http://localhost:3000 |
| Spring Boot | http://localhost:8080 |
| FastAPI | http://localhost:8001 |

### News Scheduler

```powershell
cd ai
python news_scheduler.py --once
```

뉴스 수집 주기는 `NEWS_CRAWL_INTERVAL_HOURS`로 설정하며,
기본값은 2시간입니다.

### Notes

- Spring Boot와 FastAPI 모두 MySQL 연결이 필요합니다.
- AI 서버 연결 포트가 일치하도록 설정해야 합니다.
- `AiAnalysisController`의 기본 포트는 8001이며,
  `SentimentAiClientService`는 8000을 사용하므로
  실제 실행 환경에 맞게 통일해야 합니다.
- 전체 데이터베이스 스키마는 별도로 준비해야 합니다.

</details>

<br>

---

> 본 프로젝트는 교육 및 금융 정보 분석을 목적으로 개발되었으며,
> AI 분석 결과는 투자 권유를 목적으로 하지 않습니다.

<img src="https://capsule-render.vercel.app/api?type=waving&color=16324F&height=100&section=footer" width="100%"/>
