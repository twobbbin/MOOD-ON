package com.moodon.backend;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestClientResponseException;
import java.util.Map;
import java.util.function.Supplier;

@Service
public class FastApiClient {
    private final RestClient client;

    public FastApiClient(@Value("${fastapi.base-url}") String baseUrl) {
        var factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(3000);
        factory.setReadTimeout(90000);
        client = RestClient.builder().baseUrl(baseUrl).requestFactory(factory).build();
    }

    public RestClient client() {
        return client;
    }

    public ResponseEntity<?> forward(Supplier<ResponseEntity<Map>> request) {
        try {
            return request.get();
        } catch (RestClientResponseException e) {
            int status = e.getStatusCode().value();
            if (status >= 400 && status < 500) {
                return ResponseEntity.status(status)
                    .body(Map.of("error", status == 409 ? "해당 종목은 이미 분석 중입니다."
                        : status == 404 ? "요청한 데이터를 찾을 수 없습니다."
                        : "AI 요청을 처리할 수 없습니다."));
            }
            return ResponseEntity.status(502).body(Map.of("error", "AI 서버 처리 오류"));
        } catch (RestClientException e) {
            return ResponseEntity.status(503).body(Map.of("error", "AI 서버에 연결할 수 없습니다."));
        }
    }
}
