package com.example.Expense.Tracker.models.DTO;

import com.example.Expense.Tracker.models.entity.ExpenseCategory;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class ExpenseResponseDTO {
    Long expenseId;
    String title;
    String description;
    ExpenseCategory category;
    BigDecimal amount;
    LocalDate date;
}
