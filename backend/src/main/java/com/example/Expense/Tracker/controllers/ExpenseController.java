package com.example.Expense.Tracker.controllers;

import com.example.Expense.Tracker.models.DTO.ExpenseRequestDTO;
import com.example.Expense.Tracker.models.DTO.ExpenseResponseDTO;
import com.example.Expense.Tracker.models.Expense;
import com.example.Expense.Tracker.models.User;
import com.example.Expense.Tracker.services.AuthService;
import com.example.Expense.Tracker.services.ExpenseService;
import com.example.Expense.Tracker.utils.AuthUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/expense")
@RequiredArgsConstructor
public class ExpenseController {

    private final AuthUtil authUtil;
    private final ExpenseService expenseService;
    private final AuthService authService;

    @GetMapping("/")
    public ResponseEntity<?> GetAllExpenses(@CookieValue("token") String token){
        String email = authUtil.getUsernameFromToken(token);
        if(email.isEmpty()){
            return ResponseEntity.status(400).body("{\"message\":\"Please Login.\"}");
        }

        return ResponseEntity.ok(expenseService.findExpenseByUserEmail(email));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getExpenseById(
            @PathVariable Long id,
            @CookieValue("token") String token) {

        String email = authUtil.getUsernameFromToken(token);
        if (email == null || email.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("{\"message\":\"Please login.\"}");
        }

        Expense expense = expenseService.findExpenseByExpenseId(id);
        if (expense == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("{\"message\":\"Expense not found or access denied.\"}");
        }

        return ResponseEntity.ok(expense);
    }


    @PostMapping("/")
    public ResponseEntity<?> createExpense(@RequestBody ExpenseRequestDTO request, @CookieValue("token") String token) {
        System.out.println(request);
        String email = authUtil.getUsernameFromToken(token);
        if(email.isEmpty()){
            return ResponseEntity.status(400).body("{\"message\":\"Please Login.\"}");
        }
        User user = authService.findUserByEmail(email);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("{\"message\":\"Invalid user.\"}");
        }

        Expense expense = new Expense();
        expense.setUser(user);
        expense.setTitle(request.getTitle());
        expense.setDescription(request.getDescription());
        expense.setCategory(request.getCategory());
        expense.setAmount(request.getAmount());
        expense.setDate(request.getDate());

        Expense created = expenseService.createExpense(expense);

        return ResponseEntity.ok(created);
    }



    @PutMapping("/{id}")
    public ResponseEntity<?> updateExpense(
            @PathVariable Long id,
            @RequestBody ExpenseRequestDTO request,
            @CookieValue("token") String token) {

        String email = authUtil.getUsernameFromToken(token);

        if (email == null || email.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("{\"message\":\"Please login.\"}");
        }

        // First check if expense exists and belongs to user
        Expense existing = expenseService.findExpenseByExpenseId(id);
        if (existing == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("{\"message\":\"Expense not found or access denied.\"}");
        }

        // Update fields
        existing.setTitle(request.getTitle());
        existing.setDescription(request.getDescription());
        existing.setCategory(request.getCategory());
        existing.setAmount(request.getAmount());
        existing.setDate(request.getDate());

        Expense updated = expenseService.updateExpense(existing);
        return ResponseEntity.ok(updated);
    }


    @DeleteMapping("/{expenseId}")
    public ResponseEntity<?> deleteExpense(
            @PathVariable Long expenseId,
            @CookieValue("token") String token) {

        System.out.println(expenseId);
        String email = authUtil.getUsernameFromToken(token);
        if (email == null || email.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("{\"message\":\"Please login.\"}");
        }

        System.out.println(email);

        Expense expense = expenseService.findExpenseByExpenseId(expenseId);
        System.out.println(expense);
        if (expense == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("{\"message\":\"Expense not found or access denied.\"}");
        }

        expenseService.deleteExpense(expenseId);
        return ResponseEntity.ok("{\"message\":\"Expense deleted successfully.\"}");
    }




}
