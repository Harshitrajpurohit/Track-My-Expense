package com.example.Expense.Tracker.services;

import com.example.Expense.Tracker.models.Expense;
import com.example.Expense.Tracker.models.User;
import com.example.Expense.Tracker.models.entity.ExpenseCategory;
import com.example.Expense.Tracker.repo.ExpenseRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ExpenseService {
    private final ExpenseRepo expenseRepo;

    public List<Expense> findExpenseByUserEmail(String email) {
        return expenseRepo.findExpensesByUserEmail(email);
    }


    public Expense createExpense(Expense expense) {
        return expenseRepo.save(expense);
    }

    public Expense findExpenseByExpenseId(Long id) {
        return expenseRepo.findExpenseByExpenseId(id);
    }

    public Expense updateExpense(Expense existing) {
        return expenseRepo.save(existing);
    }

    public void deleteExpense(Long id) {
        expenseRepo.deleteById(id);
    }
}
