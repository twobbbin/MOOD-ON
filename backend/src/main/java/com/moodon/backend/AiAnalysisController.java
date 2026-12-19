package com.moodon.backend;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class AiAnalysisController {
    private final FastApiClient ai;

    @GetMapping("/health")
    public ResponseEntity<?> checkHealth() {
        return ai.forward(() -> ai.client().get().uri("/api/ai/health").retrieve().toEntity(Map.class));
    }

    @PostMapping("/analyze/{stockCode}")
    public ResponseEntity<?> requestAnalysis(@PathVariable String stockCode) {
        return ai.forward(() -> ai.client().post().uri("/api/ai/analyze/{code}", stockCode).retrieve().toEntity(Map.class));
    }

    @GetMapping("/jobs/{jobId}")
    public ResponseEntity<?> getJobStatus(@PathVariable String jobId) {
        return ai.forward(() -> ai.client().get().uri("/api/ai/jobs/{id}", jobId).retrieve().toEntity(Map.class));
    }

    @GetMapping("/prediction/{stockCode}")
    public ResponseEntity<?> getStockPrediction(@PathVariable String stockCode, @RequestParam("as_of_date") String asOfDate) {
        return ai.forward(() -> ai.client().get().uri(b -> b.path("/api/ai/prediction/{code}")
            .queryParam("as_of_date", asOfDate).build(stockCode)).retrieve().toEntity(Map.class));
    }

    @GetMapping("/news-summary/{stockCode}")
    public ResponseEntity<?> getNewsSummary(@PathVariable String stockCode, @RequestParam(defaultValue = "5") int limit) {
        return ai.forward(() -> ai.client().get().uri(b -> b.path("/api/ai/news-summary/{code}")
            .queryParam("limit", limit).build(stockCode)).retrieve().toEntity(Map.class));
    }
}
