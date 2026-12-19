import { StockData, StockTerm } from '../types/stock';

export const STOCK_TERMS: StockTerm[] = [
  {
    id: 'panic-sell',
    term: '패닉셀',
    englishTerm: 'Panic Sell',
    category: '심리 매매',
    shortDesc: '공포에 질려 주식을 성급하게 손절하는 행동',
    detailedDesc: '주가가 급락할 때 공포심(Panic)에 휩싸여 이성적인 펀더멘털 분석 없이 보유 주식을 헐값에 급하게 매도해버리는 전형적인 초보 투자자의 심리 현상입니다.',
    beginnerTip: '💡 초보 투자자 팁: 지수가 함께 빠질 때의 급락은 내 종목만의 악재가 아닐 확률이 높습니다. MoodON의 패닉 디펜스 지표를 먼저 확인하세요!',
    exampleScenario: 'KOSPI 지수가 -2.5% 폭락하자 보유한 우량주가 하락하는 것을 보고 바닥에서 투매했다가 다음 날 반등을 놓치는 경우'
  },
  {
    id: 'golden-cross',
    term: '골든크로스',
    englishTerm: 'Golden Cross',
    category: '기술적 분석',
    shortDesc: '단기 이동평균선이 장기선을 상향 돌파하는 강세 신호',
    detailedDesc: '최근 20일 동안의 평균 주가가 60일 또는 120일 동안의 평균 주가를 아래에서 위로 뚫고 올라가는 현상으로, 강력한 중장기 상승 추세 전환을 암시합니다.',
    beginnerTip: '💡 초보 투자자 팁: 골든크로스 발생 후 거래량이 평소 대비 1.5배 이상 동반될 때 신뢰도가 가장 높습니다.',
    exampleScenario: '20일선이 60일선을 상향 돌파하면서 외국인 순매수가 집중될 때 분할 매수로 진입'
  },
  {
    id: 'per-pbr',
    term: 'PER / PBR',
    englishTerm: 'Price to Earnings / Book Value',
    category: '기업 가치 평가',
    shortDesc: '기업이 버는 돈(PER)과 보유 자산(PBR) 대비 주가 수준',
    detailedDesc: 'PER(주가수익비율)은 주가를 1주당 순이익으로 나눈 값이며, PBR(주가순자산비율)은 주가를 1주당 순자산으로 나눈 값입니다. 동종 업계 평균보다 낮으면 저평가로 판단합니다.',
    beginnerTip: '💡 초보 투자자 팁: 단순히 수치가 낮다고 좋은 게 아니라, 지속적인 이익 성장률과 함께 보아야 \'가치주 함정\'을 피할 수 있습니다.',
    exampleScenario: '업종 평균 PER이 25배인 반면, 해당 종목이 14배 수준에 거래될 때 상대적 저평가 매력 부각'
  },
  {
    id: 'dca-buy',
    term: '분할 매수',
    englishTerm: 'Dollar-Cost Averaging',
    category: '매매 전략',
    shortDesc: '한 번에 사지 않고 가격대별로 나누어 사는 분산 투자법',
    detailedDesc: '주가의 최저점을 맞추려 하지 않고 자금을 3~5회로 분할하여 매수함으로써 평균 매수 단가를 낮추고 단기 변동성 위험을 획기적으로 낮추는 리스크 관리 기법입니다.',
    beginnerTip: '💡 초보 투자자 팁: 하락장에 들어갈 때는 매수 간격(예: 3% 하락 시마다)과 비중을 사전에 정해두면 감정 매매를 차단할 수 있습니다.',
    exampleScenario: '100만원을 한 번에 사지 않고 30만원, 30만원, 40만원으로 3차례에 걸쳐 분할 진입'
  },
  {
    id: 'support-resistance',
    term: '지지선 & 저항선',
    englishTerm: 'Support & Resistance',
    category: '차트 분석',
    shortDesc: '주가가 더 떨어지지 않거나 넘기 힘든 심리적 가격 마지노선',
    detailedDesc: '지지선은 매수세가 강해 추가 하락을 방어하는 가격선이며, 저항선은 매도 매물이 쌓여 추가 상승을 막는 가격선입니다.',
    beginnerTip: '💡 초보 투자자 팁: 중요한 지지선이 깨지면 추가 하락 위험이 커지고, 저항선을 돌파하면 새로운 지지선으로 전환됩니다.',
    exampleScenario: '삼성전자가 73,000원의 강력한 지지선에서 세 차례 반등에 성공하는 흐름 확인'
  }
];

export const STOCKS_DATA: Record<string, StockData> = {
  NAVER: { id: 'NAVER', name: 'NAVER', code: '035420', category: '인터넷 / 플랫폼', sentimentScore: null, sentimentBreakdown: null },
  SAMSUNG_ELEC: { id: 'SAMSUNG_ELEC', name: '삼성전자', code: '005930', category: '반도체 / IT', sentimentScore: null, sentimentBreakdown: null },
  SAMSUNG_MECH: { id: 'SAMSUNG_MECH', name: '삼성전기', code: '009150', category: '전자부품 / MLCC', sentimentScore: null, sentimentBreakdown: null },
  HYUNDAI_MOTORS: { id: 'HYUNDAI_MOTORS', name: '현대차', code: '005380', category: '자동차 / 모빌리티', sentimentScore: null, sentimentBreakdown: null },
  SK_HYNIX: { id: 'SK_HYNIX', name: 'SK하이닉스', code: '000660', category: '반도체 / AI 메모리', sentimentScore: null, sentimentBreakdown: null },
};
