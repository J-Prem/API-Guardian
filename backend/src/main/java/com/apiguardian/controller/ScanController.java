package com.apiguardian.controller;

import com.apiguardian.service.ApiScannerService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/scan")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ScanController {

    private final ApiScannerService apiScannerService;

    @PostMapping
    public String startScan(@RequestParam String path) {
        apiScannerService.scanAndStore(path);
        return "Scan completed for path: " + path;
    }
}
