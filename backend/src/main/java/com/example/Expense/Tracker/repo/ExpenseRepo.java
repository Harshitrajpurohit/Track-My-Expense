package com.example.Expense.Tracker.repo;

import com.example.Expense.Tracker.models.Expense;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ExpenseRepo extends JpaRepository<Expense, Long> {

    @Query("SELECT e FROM Expense e WHERE e.user.email = :email")
    List<Expense> findExpensesByUserEmail(@Param("email") String email);

    Expense findExpenseByExpenseId(Long id);
}
