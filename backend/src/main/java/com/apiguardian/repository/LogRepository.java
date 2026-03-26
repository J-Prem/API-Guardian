package com.apiguardian.repository;

import com.apiguardian.model.ApiLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LogRepository extends JpaRepository<ApiLog, Long> {
}
