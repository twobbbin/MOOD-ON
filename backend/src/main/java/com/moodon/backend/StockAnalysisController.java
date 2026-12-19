package com.moodon.backend;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.*;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;


@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class StockAnalysisController {

    private final FastApiClient ai;

    private final KisService kisService;

        // 1. 오늘의 주식 용어 API (ai/moodon_stock_terms_100.json 100개 연동)
    @GetMapping({"/terms/today", "/ai/term/today", "/terms/random"})
    public ResponseEntity<?> getTodayTerm() {
        LocalDate today = LocalDate.now(java.time.ZoneId.of("Asia/Seoul"));
        try {
            Path jsonPath = Paths.get("../ai/moodon_stock_terms_100.json");
            if (!Files.exists(jsonPath)) {
                jsonPath = Paths.get("ai/moodon_stock_terms_100.json");
            }
            ObjectMapper mapper = new ObjectMapper();
            List terms = mapper.readValue(
                jsonPath.toFile(),
                List.class
            );

            if (terms != null && !terms.isEmpty()) {
                int idx = (int) Math.floorMod(today.toEpochDay(), terms.size());
                Map selected = (Map) terms.get(idx);

                Map<String, Object> result = new HashMap<>();
                result.put("id", selected.getOrDefault("id", idx + 1));
                result.put("term", selected.get("term"));
                result.put("definition", selected.get("description"));
                result.put("description", selected.get("description"));
                result.put("date", today.format(DateTimeFormatter.ofPattern("yyyy.MM.dd")));
                result.put("source", selected.getOrDefault("source", "MoodON AI 금융 용어 사전"));
                result.put("category", selected.getOrDefault("category", "주식 기초"));
                return ResponseEntity.ok(result);
            }
        } catch (Exception e) {
            // 파일 읽기 실패 시 기본 폴백 반환
        }

        Map<String, Object> fallback = new HashMap<>();
        fallback.put("id", 1);
        fallback.put("term", "눌림목 매수");
        fallback.put("definition", "주가가 강한 상승 추세를 이어가던 중 단기 차익 실현 매물로 인해 일시적으로 조정을 받는 구간에서 진입하는 전략입니다.");
        fallback.put("description", "주가가 강한 상승 추세를 이어가던 중 단기 차익 실현 매물로 인해 일시적으로 조정을 받는 구간에서 진입하는 전략입니다.");
        fallback.put("date", today.format(DateTimeFormatter.ofPattern("yyyy.MM.dd")));
        fallback.put("source", "MoodON AI 금융 용어 사전 · 매매 기법");
        fallback.put("category", "매매 기법");
        return ResponseEntity.ok(fallback);
    }

    // 2. 메인 대시보드 API
    @GetMapping("/dashboard")
    public ResponseEntity<DashboardResponseDto> getDashboard() {
        Map<String, Object> kospiData = kisService.fetchKospiIndex();
        Double kospiIndex = (Double) kospiData.get("index");
        Double kospiChange = (Double) kospiData.get("changeRate");

        String marketMood = kospiChange == null ? "KOSPI 조회 불가" : kospiChange > 0.5 ? "KOSPI 상승세 지속 중" :
                (kospiChange < -0.5 ? "KOSPI 조정 및 관망세" : "KOSPI 보합권 횡보");

        List<DashboardResponseDto.StockSummary> stockSummaries = new ArrayList<>();

        for (StockTarget target : StockTarget.values()) {
            Stock syncedStock = kisService.fetchAndSyncCurrentPrice(target.getCode());

            stockSummaries.add(DashboardResponseDto.StockSummary.builder()
                    .stockCode(target.getCode())
                    .stockName(target.getName())
                    .currentPrice(syncedStock != null && syncedStock.getCurrentPrice() != null && syncedStock.getCurrentPrice() > 0 ? syncedStock.getCurrentPrice() : null)
                    .changeRate(syncedStock != null && syncedStock.getCurrentPrice() != null && syncedStock.getCurrentPrice() > 0 && syncedStock.getChangeRate() != null ? syncedStock.getChangeRate().doubleValue() : null)
                    .sentimentScore(null)
                    .build());
        }

        DashboardResponseDto response = DashboardResponseDto.builder()
                .kospiSummary(DashboardResponseDto.MarketSummary.builder()
                        .currentIndex(kospiIndex)
                        .changeRate(kospiChange)
                        .marketMoodBrief(marketMood)
                        .build())
                .stocks(stockSummaries)
                .build();

        return ResponseEntity.ok(response);
    }

    // 3. 종목 상세 전체 뷰 API
    @GetMapping("/stocks/{code}/detail")
    public ResponseEntity<StockDataResponseDto> getStockDetail(@PathVariable String code) {
        String stockName = resolveStockName(code);

        Stock stock = kisService.fetchAndSyncCurrentPrice(code);
        Integer currentPrice = stock != null && stock.getCurrentPrice() != null && stock.getCurrentPrice() > 0
                ? stock.getCurrentPrice() : null;
        Double changeRate = currentPrice != null && stock.getChangeRate() != null ? stock.getChangeRate().doubleValue() : null;
        Integer changePrice = currentPrice != null && changeRate != null && changeRate > -100
                ? currentPrice - (int) Math.round(currentPrice / (1 + changeRate / 100.0)) : null;
        StockDataResponseDto response = StockDataResponseDto.builder()
                .id(code).name(stockName).code(code).category("KOSPI")
                .quote(StockDataResponseDto.StockQuoteDto.builder()
                    .code(code).name(stockName).currentPrice(currentPrice)
                    .changeRate(changeRate).changePrice(changePrice)
                    .volume(currentPrice == null ? null : stock.getVolume())
                    .tradingValue(currentPrice == null ? null : stock.getTradingValue())
                    .updatedAt(currentPrice == null ? null : stock.getUpdatedAt())
                    .build())
                .metrics7d(List.of()).newsSummary3Lines(List.of()).yearlyChartData(List.of())
                .build();

        return ResponseEntity.ok(response);
    }

    // 4. AI 감성 통계 API
    @GetMapping({"/ai/sentiment-stats/{code}", "/stocks/{code}/sentiment-stats", "/sentiment/{code}"})
    public ResponseEntity<?> getSentimentStats(@PathVariable String code) {
        return ai.forward(() -> ai.client().get().uri("/api/ai/sentiment-stats/{code}", code).retrieve().toEntity(Map.class));
    }

    @GetMapping({"/stocks/{code}/news", "/news/{code}"})
    public ResponseEntity<?> getStockNews(@PathVariable String code, @RequestParam(defaultValue = "5") int limit) {
        return ai.forward(() -> ai.client().get().uri(b -> b.path("/api/ai/news-summary/{code}")
                .queryParam("limit", limit).build(code)).retrieve().toEntity(Map.class));
    }

    @GetMapping({"/ai/final-conclusion/{code}", "/stocks/{code}/final-conclusion", "/conclusion/{code}"})
    public ResponseEntity<?> getFinalConclusion(@PathVariable String code) {
        return ai.forward(() -> ai.client().get().uri("/api/ai/final-conclusion/{code}", code).retrieve().toEntity(Map.class));
    }

    private String resolveStockName(String code) {
        for (StockTarget target : StockTarget.values()) {
            if (target.getCode().equals(code)) {
                return target.getName();
            }
        }
        return "선택 종목";
    }

}
