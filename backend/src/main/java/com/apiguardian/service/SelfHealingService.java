package com.apiguardian.service;

import org.springframework.stereotype.Service;

@Service
public class SelfHealingService {
    public String suggestedFix(String apiId) {
        return "Apply JWT authentication filter to prevent unauthorized access.";
    }

    public void disableApi(String apiId) {
        // Logic to disable API in gateway or app
    }
}
