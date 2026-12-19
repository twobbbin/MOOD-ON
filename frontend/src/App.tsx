import React, { useState, useEffect } from 'react';
import { STOCKS_DATA } from './data/stocks';
import { Header } from './components/Header';
import { DesktopDashboard } from './components/DesktopDashboard';
import { MyPage } from './components/MyPage';
import { AuthModal } from './components/AuthModal';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './components/Toast';

const API_BASE = 'http://localhost:8080/api';

function AppContent() {
  const [currentTab, setCurrentTab] = useState<'dashboard' | 'mypage'>('dashboard');
  const [selectedStockId, setSelectedStockId] = useState<string>('NAVER');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const { isLoggedIn, user } = useAuth();

  const initialStock = STOCKS_DATA[selectedStockId] || STOCKS_DATA.NAVER;
  const [liveStock, setLiveStock] = useState<any>(initialStock);
  const [allStocksMap, setAllStocksMap] = useState<Record<string, any>>(STOCKS_DATA);

  async function get(path: string) {
    const response = await fetch(`${API_BASE}${path}`);
    if (!response.ok) return null;
    return response.json();
  }

  function mergeQuoteAndSentiment(item: any, detail: any, sent: any) {
    return {
      ...item,
      quote: detail?.quote || undefined,
      price: detail?.quote?.currentPrice ?? undefined,
      changeRate: detail?.quote?.changeRate ?? undefined,
      sentimentScore: sent?.sentimentScore ?? null,
      sentimentStatus: sent?.sentimentStatus ?? '조회 불가',
      sentimentBreakdown: sent?.totalCount > 0 ? sent.sentimentBreakdown : null,
      analyzedNewsCount: sent?.totalCount ?? null,
    };
  }

  // Quick selector: only observed values, never mock data.
  useEffect(() => {
    let cancelled = false;
    Promise.all(Object.entries(STOCKS_DATA).map(async ([key, item]) => {
      const [detail, sent] = await Promise.all([
        get(`/stocks/${item.code}/detail`).catch(() => null),
        get(`/ai/sentiment-stats/${item.code}`).catch(() => null),
      ]);
      return [key, mergeQuoteAndSentiment(item, detail, sent)] as const;
    })).then(entries => {
      if (!cancelled) setAllStocksMap(Object.fromEntries(entries));
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const base = STOCKS_DATA[selectedStockId] || STOCKS_DATA.NAVER;
    setLiveStock(base);
    let cancelled = false;
    const code = base.code;
    async function fetchStock() {
      const conclusionPromise = get(`/ai/final-conclusion/${code}`).catch(() => null);
      const [detail, sent, news, prices, dailySent, comparison] = await Promise.all([
        get(`/stocks/${code}/detail`).catch(() => null),
        get(`/ai/sentiment-stats/${code}`).catch(() => null),
        get(`/stocks/${code}/news?limit=5`).catch(() => null),
        get(`/stocks/${code}/prices/daily`).catch(() => null),
        get(`/stocks/${code}/sentiment/daily`).catch(() => null),
        get(`/market/compare/${code}`).catch(() => null),
      ]);
      if (cancelled) return;
      const updated: any = mergeQuoteAndSentiment(base, detail, sent);
      updated.newsSummary3Lines = Array.isArray(news?.news) ? news.news.slice(0, 3) : [];
      updated.news = Array.isArray(news?.news) ? news.news : [];
      updated.newsUnavailable = news == null;

      // Display common dates with all three observations; missing values are not interpolated.
      // Use the same count-weighted score as the seven-day sentiment API.
      const sentimentByDate = new Map<string, number>();
      if (Array.isArray(dailySent)) for (const row of dailySent) {
        const total = Number(row.totalArticles);
        if (row.targetDate && total > 0 && row.positiveCount != null && row.neutralCount != null) {
          sentimentByDate.set(String(row.targetDate), Math.round(100 * (Number(row.positiveCount) + 0.5 * Number(row.neutralCount)) / total));
        }
      }
      const kospiByDate = new Map<string, number>();
      if (Array.isArray(comparison?.daily)) for (const row of comparison.daily) {
        const raw = String(row.date || '');
        const date = /^\d{8}$/.test(raw) ? `${raw.slice(0,4)}-${raw.slice(4,6)}-${raw.slice(6,8)}` : raw;
        if (row.kospiIndex != null && Number.isFinite(Number(row.kospiIndex))) kospiByDate.set(date, Number(row.kospiIndex));
      }
      const sorted = Array.isArray(prices) ? [...prices].sort((a,b) => String(a.tradeDate).localeCompare(String(b.tradeDate))) : [];
      updated.metrics7d = sorted.slice(-7).flatMap(p => {
        const d = String(p.tradeDate);
        const sentimentScore = sentimentByDate.get(d);
        const kospiIndex = kospiByDate.get(d);
        if (sentimentScore == null || kospiIndex == null || p.closePrice == null || !Number.isFinite(Number(p.closePrice))) return [];
        return [{ day: d.slice(5).replace('-', '.'), fullDate: d.replace(/-/g, '.'), sentimentScore, stockPrice: Number(p.closePrice), kospiIndex }];
      });
      updated.yearlyChartData = sorted.filter(p => [p.openPrice,p.highPrice,p.lowPrice,p.closePrice,p.volume].every(v => v != null && Number.isFinite(Number(v)))).map(p => ({
        date: String(p.tradeDate).replace(/-/g, '.'), label: String(p.tradeDate).slice(5).replace('-', '.'),
        open: Number(p.openPrice), high: Number(p.highPrice), low: Number(p.lowPrice), close: Number(p.closePrice), volume: Number(p.volume),
      }));
      setLiveStock(updated);
      setAllStocksMap(prev => ({ ...prev, [selectedStockId]: updated }));
      const conc = await conclusionPromise;
      if (cancelled || !conc) return;
      const withConclusion = { ...updated };
      if (typeof conc?.guidance === 'string' || typeof conc?.conclusion === 'string') {
        const badgeMap: Record<string, string> = { positive: '긍정 요인', mixed: '혼재', negative: '부정 요인', neutral: '중립' };
        const relative = conc.marketComparison?.relativeReturn;
        withConclusion.finalConclusion = {
          badge: badgeMap[conc.badge] || '분석 결과',
          guidance: conc.guidance ?? conc.conclusion,
          targetSupport: relative != null ? `시장 대비 상대수익률 ${Number(relative).toFixed(2)}%p` : (conc.keyFactors?.[0] ?? '정보 없음'),
          psychologicalTip: conc.psychologicalTip ?? '정보 없음',
        };
      }

      if (conc?.marketComparison?.stockReturn != null && conc?.marketComparison?.kospiReturn != null) {
        withConclusion.panicDefense = {
          isActive: true, stockChangePercent: Number(conc.marketComparison.stockReturn),
          kospiChangePercent: Number(conc.marketComparison.kospiReturn), badgeText: 'AI 시장 비교',
          headline: conc.keyFactors?.[0] ?? '시장 비교 정보',
          recommendation: conc.riskFactors?.[0] ?? '추가 위험 요인 정보 없음',
          defenseType: 'market_rebound',
        };
      }

      setLiveStock(withConclusion);
      setAllStocksMap(prev => ({ ...prev, [selectedStockId]: withConclusion }));
    }
    fetchStock();
    return () => { cancelled = true; };
  }, [selectedStockId]);

  const openMyPage = () => {
    if (isLoggedIn) setCurrentTab('mypage');
    else setIsAuthOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col antialiased">
      <Header
        currentTab={currentTab}
        onSelectTab={(tab) => {
          if (tab === 'mypage') {
            openMyPage();
          } else if (tab === 'dashboard') {
            setCurrentTab('dashboard');
          }
        }}
        isLoggedIn={isLoggedIn}
        userName={user?.name || '사용자'}
        onOpenAuth={() => setIsAuthOpen(true)}
      />
      <main className="flex-1">
        {currentTab === 'mypage' && isLoggedIn ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
            <MyPage onBackToDashboard={() => setCurrentTab('dashboard')} />
          </div>
        ) : (
          <DesktopDashboard
            selectedStock={liveStock}
            onSelectStock={(id) => setSelectedStockId(id)}
            stocksData={allStocksMap}
          />
        )}
      </main>
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      <footer className="bg-white border-t border-slate-200 py-6 px-4 text-center text-xs text-slate-600">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-extrabold text-slate-900">Mood <span className="text-blue-600">ON?</span></span>
          <span>본 서비스의 분석 지표는 투자 참고용이며 최종 투자 결정 및 책임은 투자자 본인에게 있습니다.</span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </AuthProvider>
  );
}
