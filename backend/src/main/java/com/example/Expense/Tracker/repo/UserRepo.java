package com.example.Expense.Tracker.repo;

import com.example.Expense.Tracker.models.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepo extends JpaRepository<User, Long> {

    User findUserByEmail(String email);

}
