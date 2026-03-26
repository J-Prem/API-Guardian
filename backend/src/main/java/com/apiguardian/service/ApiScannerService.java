package com.apiguardian.service;

import com.apiguardian.model.Api;
import com.apiguardian.repository.ApiRepository;
import com.apiguardian.util.CodeScannerUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ApiScannerService {

    private final ApiRepository apiRepository;
    private final CodeScannerUtil codeScannerUtil;

    public void scanAndStore(String directoryPath) {
        List<Api> scannedApis = codeScannerUtil.scanDirectory(directoryPath);
        for (Api scannedApi : scannedApis) {
            apiRepository.findByEndpointAndMethod(scannedApi.getEndpoint(), scannedApi.getMethod())
                    .ifPresentOrElse(
                            existing -> {
                                existing.setStatus("Active");
                                existing.setLastUsed(LocalDateTime.now());
                                apiRepository.save(existing);
                            },
                            () -> {
                                scannedApi.setLastUsed(LocalDateTime.now());
                                scannedApi.setStatus("Active");
                                apiRepository.save(scannedApi);
                            }
                    );
        }
    }
}
