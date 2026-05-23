package com.fincart.service;

import com.fincart.model.CartItem;
import com.fincart.model.Product;
import com.fincart.repository.CartItemRepository;
import com.fincart.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CartService {

    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;

    public CartItem addToCart(String userEmail, Long productId, Integer quantity) {

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        CartItem cartItem = CartItem.builder()
                .userEmail(userEmail)
                .product(product)
                .quantity(quantity)
                .totalPrice(product.getPrice() * quantity)
                .build();

        return cartItemRepository.save(cartItem);
    }

    public List<CartItem> getCart(String userEmail) {
        return cartItemRepository.findByUserEmail(userEmail);
    }

    public String removeCartItem(Long cartItemId) {
        cartItemRepository.deleteById(cartItemId);
        return "Cart item removed successfully";
    }
}