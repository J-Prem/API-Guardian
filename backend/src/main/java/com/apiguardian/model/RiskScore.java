package com.apiguardian.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "risk_scores")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RiskScore {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "api_id")
    private Api api;

    private int score;
    private String reason;
}
