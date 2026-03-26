package com.apiguardian.service;

import com.apiguardian.model.Api;
import com.apiguardian.repository.ApiRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ApiAnalyzerService {

    private final ApiRepository apiRepository;

    public void classifyApis() {
        List<Api> apis = apiRepository.findAll();
        for (Api api : apis) {
            long daysSinceUsed = ChronoUnit.DAYS.between(api.getLastUsed(), LocalDateTime.now());
            if (daysSinceUsed > 30) {
                api.setStatus("Zombie");
            } else if (api.getStatus().equals("Shadow")) {
                // Logic for Shadow APIs (documented vs scanned)
            } else {
                api.setStatus("Active");
            }
            apiRepository.save(api);
        }
    }
}
