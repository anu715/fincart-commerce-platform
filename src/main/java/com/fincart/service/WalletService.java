package com.fincart.service;

import com.fincart.model.Transaction;
import com.fincart.model.User;
import com.fincart.repository.TransactionRepository;
import com.fincart.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class WalletService {

    private final UserRepository userRepository;
    private final TransactionRepository transactionRepository;

    public User addMoney(String userEmail, Double amount) {

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setWalletBalance(user.getWalletBalance() + amount);

        Transaction transaction = Transaction.builder()
                .userEmail(userEmail)
                .amount(amount)
                .transactionType("WALLET_TOPUP")
                .transactionDate(LocalDateTime.now())
                .build();

        transactionRepository.save(transaction);

        return userRepository.save(user);
    }

    public Double getBalance(String userEmail) {

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return user.getWalletBalance();
    }

    public List<Transaction> getTransactions(String userEmail) {
        return transactionRepository.findByUserEmail(userEmail);
    }
}
