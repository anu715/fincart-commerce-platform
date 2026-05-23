package com.fincart.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
@CrossOrigin("*")
public class UserController {

    @GetMapping("/profile")
    public String profile() {
        return "User profile API working";
    }
}
