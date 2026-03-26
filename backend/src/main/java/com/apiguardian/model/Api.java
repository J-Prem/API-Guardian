package com.apiguardian.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "apis")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Api {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String endpoint;
    private String method;
    private LocalDateTime lastUsed;
    private String status; // Active, Zombie, Shadow, Deprecated

    private boolean hasAuth;
    private boolean isHttps;
    private boolean hasRateLimiting;
    private boolean sensitiveData;
}
