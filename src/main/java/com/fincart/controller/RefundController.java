package com.fincart.controller;

import com.fincart.model.Refund;
import com.fincart.service.RefundService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/refunds")
@RequiredArgsConstructor
@CrossOrigin("*")
public class RefundController {

    private final RefundService refundService;

    @PostMapping("/request/{orderId}")
    public Refund requestRefund(@PathVariable Long orderId) {
        return refundService.requestRefund(orderId);
    }

    @GetMapping("/user/{userEmail}")
    public List<Refund> getUserRefunds(@PathVariable String userEmail) {
        return refundService.getUserRefunds(userEmail);
    }

    @GetMapping("/all")
    public List<Refund> getAllRefunds() {
        return refundService.getAllRefunds();
    }

    @PutMapping("/approve/{refundId}")
    public Refund approveRefund(@PathVariable Long refundId) {
        return refundService.approveRefund(refundId);
    }

    @PutMapping("/reject/{refundId}")
    public Refund rejectRefund(@PathVariable Long refundId) {
        return refundService.rejectRefund(refundId);
    }
}
