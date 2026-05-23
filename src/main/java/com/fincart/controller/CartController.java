package com.fincart.controller;

import com.fincart.model.CartItem;
import com.fincart.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
@CrossOrigin("*")
public class CartController {

    private final CartService cartService;

    @PostMapping("/add")
    public CartItem addToCart(
            @RequestParam String userEmail,
            @RequestParam Long productId,
            @RequestParam Integer quantity
    ) {
        return cartService.addToCart(userEmail, productId, quantity);
    }

    @GetMapping("/{userEmail}")
    public List<CartItem> getCart(@PathVariable String userEmail) {
        return cartService.getCart(userEmail);
    }

    @DeleteMapping("/remove/{cartItemId}")
    public String removeCartItem(@PathVariable Long cartItemId) {
        return cartService.removeCartItem(cartItemId);
    }
}
