package com.fincart.service;

import com.fincart.model.*;
import com.fincart.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final UserRepository userRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final OrdersRepository ordersRepository;
    private final TransactionRepository transactionRepository;

    public Orders placeOrder(String userEmail) {

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<CartItem> cartItems = cartItemRepository.findByUserEmail(userEmail);

        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        double totalAmount = cartItems.stream()
                .mapToDouble(CartItem::getTotalPrice)
                .sum();

        if (user.getWalletBalance() < totalAmount) {
            throw new RuntimeException("Insufficient wallet balance");
        }

        for (CartItem item : cartItems) {
            Product product = item.getProduct();

            if (product.getStock() < item.getQuantity()) {
                throw new RuntimeException("Insufficient stock for " + product.getName());
            }

            product.setStock(product.getStock() - item.getQuantity());
            productRepository.save(product);
        }

        user.setWalletBalance(user.getWalletBalance() - totalAmount);
        userRepository.save(user);

        Orders order = Orders.builder()
                .userEmail(userEmail)
                .totalAmount(totalAmount)
                .orderDate(LocalDateTime.now())
                .status(OrderStatus.PAID)
                .build();

        Orders savedOrder = ordersRepository.save(order);

        Transaction transaction = Transaction.builder()
                .userEmail(userEmail)
                .amount(totalAmount)
                .transactionType("ORDER_PAYMENT")
                .transactionDate(LocalDateTime.now())
                .build();

        transactionRepository.save(transaction);

        cartItemRepository.deleteAll(cartItems);

        return savedOrder;
    }

    public List<Orders> getUserOrders(String userEmail) {
        return ordersRepository.findByUserEmail(userEmail);
    }

    public List<Orders> getAllOrders() {
        return ordersRepository.findAll();
    }
}
