package com.apiguardian.controller;

import com.apiguardian.model.Api;
import com.apiguardian.repository.ApiRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/apis")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ApiController {

    private final ApiRepository apiRepository;

    @GetMapping
    public List<Api> getAllApis() {
        return apiRepository.findAll();
    }
}
