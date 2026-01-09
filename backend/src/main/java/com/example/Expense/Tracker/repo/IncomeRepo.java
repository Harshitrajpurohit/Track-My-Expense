package com.example.Expense.Tracker.repo;

import com.example.Expense.Tracker.models.Expense;
import com.example.Expense.Tracker.models.Income;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface IncomeRepo extends JpaRepository<Income, Long> {

    @Query("SELECT e FROM Income e WHERE e.user.email = :email")
    List<Income> findIncomeByUserEmail(@Param("email") String email);

    Income findIncomeByIncomeId(Long id);
}
