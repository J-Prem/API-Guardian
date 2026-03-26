package com.apiguardian.service;

import com.apiguardian.model.Api;
import com.apiguardian.model.RiskScore;
import com.apiguardian.repository.ApiRepository;
import com.apiguardian.repository.RiskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class RiskService {

    private final ApiRepository apiRepository;
    private final RiskRepository riskRepository;
    private final RestTemplate restTemplate = new RestTemplate();

    private static final String AI_SERVICE_URL = "http://localhost:8000/risk-score";

    public void calculateRisks() {
        List<Api> apis = apiRepository.findAll();
        for (Api api : apis) {
            Map<String, Object> request = Map.of(
                    "id", api.getId(),
                    "endpoint", api.getEndpoint(),
                    "method", api.getMethod(),
                    "last_used_days", ChronoUnit.DAYS.between(api.getLastUsed(), LocalDateTime.now()),
                    "has_auth", api.isHasAuth(),
                    "is_https", api.isHttps(),
                    "has_rate_limiting", api.isHasRateLimiting(),
                    "sensitive_data_detected", api.isSensitiveData()
            );

            try {
                Map<String, Object> response = restTemplate.postForObject(AI_SERVICE_URL, request, Map.class);
                if (response != null) {
                    RiskScore riskScore = RiskScore.builder()
                            .api(api)
                            .score((Integer) response.get("score"))
                            .reason((String) response.get("reason"))
                            .build();
                    riskRepository.save(riskScore);
                }
            } catch (Exception e) {
                // Log error or handle offline AI service
            }
        }
    }
}
