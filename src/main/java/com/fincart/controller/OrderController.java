package com.fincart.controller;

import com.fincart.model.Orders;
import com.fincart.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@CrossOrigin("*")
public class OrderController {

    private final OrderService orderService;

    @PostMapping("/place")
    public Orders placeOrder(@RequestParam String userEmail) {
        return orderService.placeOrder(userEmail);
    }

    @GetMapping("/{userEmail}")
    public List<Orders> getUserOrders(@PathVariable String userEmail) {
        return orderService.getUserOrders(userEmail);
    }

    @GetMapping("/all")
    public List<Orders> getAllOrders() {
        return orderService.getAllOrders();
    }
}
