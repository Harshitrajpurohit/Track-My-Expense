package com.example.Expense.Tracker.models.DTO;

import com.example.Expense.Tracker.models.entity.IncomeSource;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class IncomeRequestDTO {
    String title;
    String description;
    IncomeSource source;
    BigDecimal amount;
    LocalDate date;
}
