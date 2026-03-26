package com.apiguardian.controller;

import com.apiguardian.service.RiskService;
import com.apiguardian.service.ApiAnalyzerService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/security")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class SecurityController {

    private final RiskService riskService;
    private final ApiAnalyzerService apiAnalyzerService;

    @PostMapping("/analyze")
    public String analyzeSecurity() {
        apiAnalyzerService.classifyApis();
        riskService.calculateRisks();
        return "Security analysis and risk scoring completed.";
    }
}
