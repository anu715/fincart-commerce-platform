package com.fincart.controller;

import com.fincart.model.OrderStatus;
import com.fincart.model.Orders;
import com.fincart.model.User;
import com.fincart.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@CrossOrigin("*")
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return adminService.getAllUsers();
    }

    @GetMapping("/orders")
    public List<Orders> getAllOrders() {
        return adminService.getAllOrders();
    }

    @PutMapping("/orders/{orderId}/status")
    public Orders updateOrderStatus(
            @PathVariable Long orderId,
            @RequestParam OrderStatus status
    ) {
        return adminService.updateOrderStatus(orderId, status);
    }

    @GetMapping("/analytics")
    public Map<String, Object> getAnalytics() {
        return adminService.getAnalytics();
    }
}
