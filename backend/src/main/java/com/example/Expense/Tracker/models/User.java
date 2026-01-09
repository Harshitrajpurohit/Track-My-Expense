package com.example.Expense.Tracker.models;

import com.example.Expense.Tracker.models.entity.AuthProviderType;
import jakarta.persistence.Entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User implements UserDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "user_id")
    private Long userId;

    private String username;

    @Column(nullable = false, unique = true)
    private String email;

    private String password;  // Hashed with BCrypt for local signup

    @Column(name = "provider_id")
    private String providerId;  // For OAuth2 (e.g., Google sub)

    @Enumerated(EnumType.STRING)
    @Column(name = "provider_type")
    private AuthProviderType providerType;  // e.g., "GOOGLE", "LOCAL"

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of();
    }

}