package com.fincart.repository;

import com.fincart.model.Refund;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RefundRepository extends JpaRepository<Refund, Long> {

    List<Refund> findByUserEmail(String userEmail);
}
