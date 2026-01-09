package com.example.Expense.Tracker.services;

import com.example.Expense.Tracker.models.DTO.LoginRequestDTO;
import com.example.Expense.Tracker.models.DTO.LoginResponseDTO;
import com.example.Expense.Tracker.models.User;
import com.example.Expense.Tracker.models.entity.AuthProviderType;
import com.example.Expense.Tracker.repo.UserRepo;
import com.example.Expense.Tracker.utils.AuthUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;

import java.util.List;

import static tools.jackson.databind.jsonFormatVisitors.JsonValueFormat.EMAIL;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepo userRepo;

    private final AuthenticationManager authenticationManager;
    private final AuthUtil authUtil;
    private final PasswordEncoder passwordEncoder;


    public List<User> getUsers() {
        return userRepo.findAll();
    }

    public User save(User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setProviderType(AuthProviderType.EMAIL);
        return userRepo.save(user);
    }

    public User findUserByEmail(String email) {
        return userRepo.findUserByEmail(email);
    }

    public LoginResponseDTO login(LoginRequestDTO loginRequestDTO) {

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequestDTO.getEmail(), loginRequestDTO.getPassword())
        );
        User user = (User) authentication.getPrincipal();

        if(user.getProviderType() != AuthProviderType.EMAIL){
            throw new IllegalArgumentException("Unsupported login, your provider is: "+user.getProviderType().toString());
        }

        String token = authUtil.generateAccessToken(user);

        return new LoginResponseDTO(token, user.getUserId());
    }




    public LoginResponseDTO handleOAuth2LoginRequest(OAuth2User oAuth2User, String registrationId) {
        // fetch providerId and providerType

        AuthProviderType providerType = authUtil.getProviderType(registrationId);
        String providerId = authUtil.determineProviderIdFromOAuth2User(oAuth2User, registrationId);

        String email = oAuth2User.getAttribute("email");

        User user = userRepo.findUserByEmail(email);

        if(user == null){
            // signup
            String username = authUtil.determineUsernameFromOAuth2User(oAuth2User, registrationId, providerId);
            user = new User();
            user.setEmail(email);
            user.setProviderId(providerId);
            user.setProviderType(providerType);
            userRepo.save(user);

        }else{
            //
            System.out.println(user.getProviderType());
            System.out.println(providerType);
            if (user.getProviderType() != providerType) {
                throw new OAuth2AuthenticationException(
                        "Account already registered using " + user.getProviderType()
                );
//                return ResponseEntity.status(400).body("{\"message\" :\"Account already registered using a different provider "+user.getProviderType()+" \"}");
            }
        }

        LoginResponseDTO loginResponseDTO = new LoginResponseDTO(authUtil.generateAccessToken(user), user.getUserId());

        return loginResponseDTO;

    }
}
