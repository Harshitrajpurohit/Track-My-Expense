package com.example.Expense.Tracker.models.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class SignUpRequestDTO {
    private String username;
    private String email;
    private String password;
}
