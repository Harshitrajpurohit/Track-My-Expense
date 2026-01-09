package com.example.Expense.Tracker.controllers;

import com.example.Expense.Tracker.models.DTO.IncomeRequestDTO;
import com.example.Expense.Tracker.models.Income;
import com.example.Expense.Tracker.models.User;
import com.example.Expense.Tracker.services.AuthService;
import com.example.Expense.Tracker.services.IncomeService;
import com.example.Expense.Tracker.utils.AuthUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/income")
@RequiredArgsConstructor
public class IncomeController {

    private final AuthUtil authUtil;
    private final IncomeService incomeService;
    private final AuthService authService;


    @GetMapping("/")
    public ResponseEntity<?> getAllIncomes(@CookieValue("token") String token) {
        String email = authUtil.getUsernameFromToken(token);
        if (email == null || email.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("{\"message\":\"Please login.\"}");
        }
        List<Income> incomes = incomeService.findIncomeByUserEmail(email);
        return ResponseEntity.ok(incomes);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getIncomeById(
            @PathVariable Long id,
            @CookieValue("token") String token) {

        String email = authUtil.getUsernameFromToken(token);
        if (email == null || email.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("{\"message\":\"Please login.\"}");
        }

        Income income = incomeService.findIncomeByIncomeId(id);
        if (income == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("{\"message\":\"Income not found or access denied.\"}");
        }

        return ResponseEntity.ok(income);
    }


    @PostMapping("/")
    public ResponseEntity<?> createIncome(
            @RequestBody IncomeRequestDTO request,
            @CookieValue("token") String token) {

        String email = authUtil.getUsernameFromToken(token);
        if (email == null || email.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("{\"message\":\"Please login.\"}");
        }

        User user = authService.findUserByEmail(email);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("{\"message\":\"Invalid user.\"}");
        }

        Income income = new Income();
        income.setUser(user);
        income.setTitle(request.getTitle());
        income.setDescription(request.getDescription());
        income.setSource(request.getSource());
        income.setAmount(request.getAmount());
        income.setDate(request.getDate());

        Income created = incomeService.createIncome(income);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }


    @PutMapping("/{id}")
    public ResponseEntity<?> updateIncome(
            @PathVariable Long id,
            @RequestBody IncomeRequestDTO request,
            @CookieValue("token") String token) {

        String email = authUtil.getUsernameFromToken(token);
        if (email == null || email.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("{\"message\":\"Please login.\"}");
        }

        Income existing = incomeService.findIncomeByIncomeId(id);
        if (existing == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("{\"message\":\"Income not found or access denied.\"}");
        }

        existing.setTitle(request.getTitle());
        existing.setDescription(request.getDescription());
        existing.setSource(request.getSource());
        existing.setAmount(request.getAmount());
        existing.setDate(request.getDate());

        Income updated = incomeService.updateIncome(existing);
        return ResponseEntity.ok(updated);
    }


    @DeleteMapping("/{incomeId}")
    public ResponseEntity<?> deleteIncome(
            @PathVariable Long incomeId,
            @CookieValue("token") String token) {

        String email = authUtil.getUsernameFromToken(token);
        if (email == null || email.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("{\"message\":\"Please login.\"}");
        }

        Income income = incomeService.findIncomeByIncomeId(incomeId);
        if (income == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("{\"message\":\"Income not found or access denied.\"}");
        }

        incomeService.deleteIncome(incomeId);
        return ResponseEntity.ok("{\"message\":\"Income deleted successfully.\"}");
    }

}
