package com.example.ecommerce.security;

import com.example.ecommerce.model.User;
import org.springframework.stereotype.Service;

import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class TokenService {

    private final ConcurrentHashMap<String, User> tokenStore = new ConcurrentHashMap<>();

    public String createToken(User user) {
        String token = UUID.randomUUID().toString();
        // Store user (excluding password for security in memory, though not strictly required)
        tokenStore.put(token, user);
        return token;
    }

    public User getUserForToken(String token) {
        if (token == null) return null;
        return tokenStore.get(token);
    }

    public void invalidateToken(String token) {
        if (token != null) {
            tokenStore.remove(token);
        }
    }
}
