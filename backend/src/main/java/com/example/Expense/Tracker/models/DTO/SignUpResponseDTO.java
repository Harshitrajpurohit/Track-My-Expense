package com.example.Expense.Tracker.models.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class SignUpResponseDTO {
    String message;
    Integer status;
}
