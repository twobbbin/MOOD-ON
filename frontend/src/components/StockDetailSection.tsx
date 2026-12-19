import React, { useState } from 'react';
import { DailyMetric, Stock } from '../types/stock';
import { Activity, Info, Eye } from 'lucide-react';

interface StockDetailSectionProps {
  stockCode: string;
  stockName: string;
  stock: Stock;
}

export const StockDetailSection: React.FC<StockDetailSectionProps> = ({
  stockCode,
  stockName,
  stock,
}) => {
  const currentPrice = stock?.quote?.currentPrice ?? stock?.price;
  const changeAmount = stock?.quote?.changePrice;
  const changeRate = stock?.quote?.changeRate ?? stock?.changeRate;
  const sentimentScore = stock?.sentimentScore;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Stock Overview</p>
          <h3 className="mt-1 text-xl font-bold text-slate-900">{stockName}</h3>
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          {stockCode}
        </span>
      </div>

      {stock.quote?.updatedAt && <p className="mt-2 text-xs text-slate-500">시세 저장 시각: {stock.quote.updatedAt.replace("T", " ")}</p>}
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-xs text-slate-500">현재가</p>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">{currentPrice == null ? "조회 불가" : `${currentPrice.toLocaleString()}원`}</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-xs text-slate-500">등락폭</p>
          <p className="mt-2 text-2xl font-extrabold text-amber-600">{changeAmount == null ? "조회 불가" : `${changeAmount.toLocaleString()}원`}</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-xs text-slate-500">감성 점수</p>
          <p className="mt-2 text-2xl font-extrabold text-blue-600">{sentimentScore == null ? "분석 데이터 없음" : `${sentimentScore.toFixed(0)}점`}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
        <span>변동률</span>
        <span className={`font-bold ${changeRate != null && changeRate >= 0 ? 'text-rose-500' : 'text-blue-600'}`}>
          {changeRate == null ? "조회 불가" : `${changeRate != null && changeRate >= 0 ? "+" : ""}${changeRate.toFixed(2)}%`}
        </span>
      </div>
    </section>
  );
};
