package com.fincart.service;

import com.fincart.model.OrderStatus;
import com.fincart.model.Orders;
import com.fincart.model.Product;
import com.fincart.model.User;
import com.fincart.repository.OrdersRepository;
import com.fincart.repository.ProductRepository;
import com.fincart.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;
    private final OrdersRepository ordersRepository;
    private final ProductRepository productRepository;

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public List<Orders> getAllOrders() {
        return ordersRepository.findAll();
    }

    public Orders updateOrderStatus(Long orderId, OrderStatus status) {

        Orders order = ordersRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        order.setStatus(status);

        return ordersRepository.save(order);
    }

    public Map<String, Object> getAnalytics() {

        List<User> users = userRepository.findAll();
        List<Orders> orders = ordersRepository.findAll();
        List<Product> products = productRepository.findAll();

        double totalRevenue = orders.stream()
                .mapToDouble(Orders::getTotalAmount)
                .sum();

        Map<String, Object> analytics = new HashMap<>();

        analytics.put("totalUsers", users.size());
        analytics.put("totalOrders", orders.size());
        analytics.put("totalProducts", products.size());
        analytics.put("totalRevenue", totalRevenue);

        return analytics;
    }
}
