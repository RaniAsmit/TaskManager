package com.todo.service;

import com.todo.dto.LoginRequest;
import com.todo.dto.LoginResponse;
import com.todo.dto.SignupRequest;
import com.todo.model.User;
import com.todo.repository.UserRepository;
import com.todo.security.JwtUtil;
import com.todo.util.OtpStore;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.Random;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    public User signup(SignupRequest request) {
        String email = request.getEmail().trim().toLowerCase();
        
        if (userRepository.findByEmail(email).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(User.Role.USER);

        return userRepository.save(user);
    }

    public LoginResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        LoginResponse response = new LoginResponse();
        response.setUserid(user.getUserid());
        response.setName(user.getName());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole().toString());

        return response;
    }

    public void generateOtp(String email) {
        System.out.println("=== generateOtp called ===");
        System.out.println("Email received: " + email);
        System.out.println("Email trimmed: " + (email != null ? email.trim() : "null"));
        
        Optional<User> userOptional = userRepository.findByEmail(email);
        System.out.println("User found: " + userOptional.isPresent());
        
        if (userOptional.isPresent()) {
            User user = userOptional.get();
            System.out.println("User details - ID: " + user.getUserid() + ", Email: " + user.getEmail());
        } else {
            System.out.println("No user found with email: " + email);
            System.out.println("Throwing exception: User not found");
        }
        
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        String otp = String.format("%06d", new Random().nextInt(1000000));
        System.out.println("Generating OTP for email: " + email);
        System.out.println("Generated OTP: " + otp);
        OtpStore.storeOtp(email, otp);
        System.out.println("OTP stored successfully");
    }

    public void resetPassword(String email, String otp, String newPassword) {
        System.out.println("Resetting password for email: " + email);
        String storedOtp = OtpStore.getOtp(email);
        System.out.println("Stored OTP: " + storedOtp + ", Provided OTP: " + otp);
        
        if (storedOtp == null || !storedOtp.equals(otp)) {
            System.out.println("OTP mismatch or expired");
            throw new RuntimeException("Invalid or expired OTP");
        }

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
        System.out.println("Password updated for user: " + email);

        OtpStore.removeOtp(email);
        System.out.println("OTP removed from store");
    }

    public User updateRole(Long userid, String role) {
        User user = userRepository.findById(userid)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setRole(User.Role.valueOf(role));
        return userRepository.save(user);
    }

    public User updateUser(Long userid, String name) {
        User user = userRepository.findById(userid)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (name != null && !name.isEmpty()) {
            user.setName(name);
        }

        return userRepository.save(user);
    }

    public User getUserById(Long userid) {
        return userRepository.findById(userid)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}
