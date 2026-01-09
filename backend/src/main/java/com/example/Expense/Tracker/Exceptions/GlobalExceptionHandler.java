package com.example.Expense.Tracker.Exceptions;

import io.jsonwebtoken.JwtException;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.nio.file.AccessDeniedException;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(UsernameNotFoundException.class)
    public ResponseEntity<?> handleUsernameNotFoundException(UsernameNotFoundException ex){
        return ResponseEntity.status(404).body("{\"message\":\""+ ex.getLocalizedMessage() +"\"}");
    }

    @ExceptionHandler(AuthenticationException.class)
    public ResponseEntity<?> handleAuthenticationException(AuthenticationException ex){
        return ResponseEntity.status(401).body("{\"message\":\""+ ex.getLocalizedMessage() +"\"}");
    }

    @ExceptionHandler(JwtException.class)
    public ResponseEntity<?> handleJwtException(JwtException ex){
        return ResponseEntity.status(401).body("{\"message\":\""+ ex.getLocalizedMessage() +"\"}");
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<?> handleAccessDeniedException(AccessDeniedException ex){
        return ResponseEntity.status(403).body("{\"message\":\""+ ex.getLocalizedMessage() +"\"}");
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<?> handleException(Exception ex){
        return ResponseEntity.status(500).body("{\"message\":\""+ ex.getLocalizedMessage() +"\"}");
    }

}
