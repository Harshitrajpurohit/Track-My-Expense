package com.example.Expense.Tracker.controllers;


import com.example.Expense.Tracker.models.DTO.LoginResponseDTO;
import com.example.Expense.Tracker.models.DTO.LoginRequestDTO;
import com.example.Expense.Tracker.models.DTO.SignUpRequestDTO;
import com.example.Expense.Tracker.models.DTO.SignUpResponseDTO;
import com.example.Expense.Tracker.models.User;
import com.example.Expense.Tracker.models.entity.AuthProviderType;
import com.example.Expense.Tracker.services.AuthService;
import com.example.Expense.Tracker.utils.AuthUtil;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;
import java.util.List;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;
    private final AuthUtil authUtil;

    @GetMapping("/")
    public String printHello(){
        return "hello /auth/";
    }

    @GetMapping("/me")
    public ResponseEntity<?> VerifyToken(@CookieValue("token") String token){
        if(token.isEmpty() || token==null){
            return ResponseEntity.status(400).body("{\"message\":\"Please Login.\"}");
        }
        String email = authUtil.getUsernameFromToken(token);
        if(email.isEmpty()){
            return ResponseEntity.status(400).body("{\"message\":\"Please Login.\"}");
        }
        User user = authService.findUserByEmail(email);
        if(user==null){
            return ResponseEntity.status(400).body("{\"message\":\"Please signup.\"}");
        }
        return ResponseEntity.status(200).body("{\"message\":\"Working.\"}");
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers(){
        return ResponseEntity.ok(authService.getUsers());
    }


    @PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(@RequestBody LoginRequestDTO loginRequestDTO, HttpServletResponse response){
        LoginResponseDTO loginResponseDTO = authService.login(loginRequestDTO);

        ResponseCookie cookie = ResponseCookie.from("token", loginResponseDTO.getToken())
                .httpOnly(true)
                .secure(false) // true in prod
                .sameSite("Lax")
                .path("/")
                .maxAge(Duration.ofHours(1))
                .build();

        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());
        return ResponseEntity.ok().build();

    }


    @GetMapping("/logout")
    public ResponseEntity<String> userLogout(@CookieValue("token") String token, HttpServletResponse response){
        if(token==null){
            return ResponseEntity.status(401).body("{\"message\":\"Unauthenticated\"}");
        }
        ResponseCookie cookie = ResponseCookie.from("token", "")
                .httpOnly(true)
                .secure(false) // true in prod
                .path("/")
                .maxAge(0) // expire immediately
                .build();

        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());

        return ResponseEntity.ok("{\"message\":\"Logged out successfully\"}");
    }



    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody SignUpRequestDTO signUpRequestDTO){

        User newUser = new User();
        newUser.setEmail(signUpRequestDTO.getEmail());
        newUser.setUsername(signUpRequestDTO.getUsername());
        newUser.setPassword(signUpRequestDTO.getPassword());
        newUser.setProviderType(AuthProviderType.EMAIL);

        User user = authService.findUserByEmail(newUser.getEmail());

        if(user != null){
            return ResponseEntity.status(409).body("{\"message\":\"user already available, Try Login\"}");
        }
        User isCreated = authService.save(newUser);

        if(isCreated == null){
            return ResponseEntity.status(500).body("{\"message\":\"Internal Server Error.\"}");
        }

        SignUpResponseDTO signupResponseDTO = new SignUpResponseDTO("User Created, try login.", 201);
        return ResponseEntity.status(201).body(signupResponseDTO);
    }






}
