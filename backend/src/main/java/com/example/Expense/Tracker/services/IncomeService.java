package com.example.Expense.Tracker.services;

import com.example.Expense.Tracker.models.Expense;
import com.example.Expense.Tracker.models.Income;
import com.example.Expense.Tracker.repo.IncomeRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class IncomeService {

    private final IncomeRepo incomeRepo;


    public List<Income> findIncomeByUserEmail(String email) {
        return incomeRepo.findIncomeByUserEmail(email);
    }

    public Income findIncomeByIncomeId(Long id) {
        return incomeRepo.findIncomeByIncomeId(id);
    }

    public Income createIncome(Income income) {
        return incomeRepo.save(income);
    }

    public Income updateIncome(Income existing) {
        return incomeRepo.save(existing);
    }

    public void deleteIncome(Long id) {
        incomeRepo.deleteById(id);
    }
}
