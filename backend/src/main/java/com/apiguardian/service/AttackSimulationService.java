package com.apiguardian.service;

import com.apiguardian.model.Alert;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class AttackSimulationService {
    public List<Alert> simulateSqlInjection(String endpoint) {
        return List.of(new Alert(null, "Detected SQL Injection attempt on " + endpoint, "High"));
    }
}
