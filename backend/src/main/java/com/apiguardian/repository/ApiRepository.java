package com.apiguardian.repository;

import com.apiguardian.model.Api;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ApiRepository extends JpaRepository<Api, Long> {
    Optional<Api> findByEndpointAndMethod(String endpoint, String method);
}
