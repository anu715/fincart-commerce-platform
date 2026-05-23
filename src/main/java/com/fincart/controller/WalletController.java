package com.fincart.controller;

import com.fincart.model.Transaction;
import com.fincart.model.User;
import com.fincart.service.WalletService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wallet")
@RequiredArgsConstructor
@CrossOrigin("*")
public class WalletController {

    private final WalletService walletService;

    @PostMapping("/add-money")
    public User addMoney(
            @RequestParam String userEmail,
            @RequestParam Double amount
    ) {
        return walletService.addMoney(userEmail, amount);
    }

    @GetMapping("/balance/{userEmail}")
    public Double getBalance(@PathVariable String userEmail) {
        return walletService.getBalance(userEmail);
    }

    @GetMapping("/transactions/{userEmail}")
    public List<Transaction> getTransactions(@PathVariable String userEmail) {
        return walletService.getTransactions(userEmail);
    }
}
