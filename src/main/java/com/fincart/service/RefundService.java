package com.fincart.service;

import com.fincart.model.*;
import com.fincart.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RefundService {

    private final RefundRepository refundRepository;
    private final OrdersRepository ordersRepository;
    private final UserRepository userRepository;
    private final TransactionRepository transactionRepository;

    public Refund requestRefund(Long orderId) {

        Orders order = ordersRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        Refund refund = Refund.builder()
                .orderId(order.getId())
                .userEmail(order.getUserEmail())
                .amount(order.getTotalAmount())
                .requestDate(LocalDateTime.now())
                .status(RefundStatus.REQUESTED)
                .build();

        return refundRepository.save(refund);
    }

    public List<Refund> getUserRefunds(String userEmail) {
        return refundRepository.findByUserEmail(userEmail);
    }

    public List<Refund> getAllRefunds() {
        return refundRepository.findAll();
    }

    public Refund approveRefund(Long refundId) {

        Refund refund = refundRepository.findById(refundId)
                .orElseThrow(() -> new RuntimeException("Refund not found"));

        Orders order = ordersRepository.findById(refund.getOrderId())
                .orElseThrow(() -> new RuntimeException("Order not found"));

        User user = userRepository.findByEmail(refund.getUserEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setWalletBalance(user.getWalletBalance() + refund.getAmount());
        userRepository.save(user);

        order.setStatus(OrderStatus.REFUNDED);
        ordersRepository.save(order);

        refund.setStatus(RefundStatus.APPROVED);

        Transaction transaction = Transaction.builder()
                .userEmail(refund.getUserEmail())
                .amount(refund.getAmount())
                .transactionType("REFUND")
                .transactionDate(LocalDateTime.now())
                .build();

        transactionRepository.save(transaction);

        return refundRepository.save(refund);
    }

    public Refund rejectRefund(Long refundId) {

        Refund refund = refundRepository.findById(refundId)
                .orElseThrow(() -> new RuntimeException("Refund not found"));

        refund.setStatus(RefundStatus.REJECTED);

        return refundRepository.save(refund);
    }
}