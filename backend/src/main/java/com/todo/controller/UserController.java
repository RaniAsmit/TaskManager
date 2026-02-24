package com.todo.controller;

import com.todo.dto.*;
import com.todo.model.User;
import com.todo.security.JwtUtil;
import com.todo.security.TokenBlacklist;
import com.todo.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/auth")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/signup")
    public ApiResponse<User> signup(@RequestBody SignupRequest request) {
        try {
            User user = userService.signup(request);
            return new ApiResponse<>(true, "Signup successful", user);
        } catch (Exception e) {
            return new ApiResponse<>(false, e.getMessage());
        }
    }

    @PostMapping("/login")
    public ApiResponse<LoginResponseWithToken> login(@RequestBody LoginRequest request) {
        try {
            LoginResponse loginResponse = userService.login(request);
            String token = jwtUtil.generateToken(loginResponse.getEmail(), loginResponse.getUserid());

            LoginResponseWithToken response = new LoginResponseWithToken();
            response.setToken(token);
            response.setUserid(loginResponse.getUserid());
            response.setName(loginResponse.getName());
            response.setEmail(loginResponse.getEmail());
            response.setRole(loginResponse.getRole());

            return new ApiResponse<>(true, "Login successful", response);
        } catch (Exception e) {
            return new ApiResponse<>(false, e.getMessage());
        }
    }

    @PostMapping("/logout")
    public ApiResponse<Void> logout(@RequestHeader(value = "Authorization", required = false) String authHeader) {
        try {
            if (authHeader != null && authHeader.startsWith("Bearer ")) {
                String token = authHeader.substring(7);
                TokenBlacklist.addToBlacklist(token);
            }
            return new ApiResponse<>(true, "Logout successful");
        } catch (Exception e) {
            return new ApiResponse<>(false, e.getMessage());
        }
    }

    @PostMapping("/forgot-password")
    public ApiResponse<Void> forgotPassword(@RequestBody ForgotPasswordRequest request) {
        try {
            System.out.println("Forgot password request received for email: " + request.getEmail());
            userService.generateOtp(request.getEmail());
            System.out.println("OTP generated and stored successfully");
            return new ApiResponse<>(true, "OTP sent to email");
        } catch (Exception e) {
            System.out.println("Error in forgot password: " + e.getMessage());
            e.printStackTrace();
            return new ApiResponse<>(false, e.getMessage());
        }
    }

    @PostMapping("/reset-password")
    public ApiResponse<Void> resetPassword(@RequestBody OtpRequest request) {
        try {
            System.out.println("Reset password request received for email: " + request.getEmail());
            System.out.println("OTP provided: " + request.getOtp());
            userService.resetPassword(request.getEmail(), request.getOtp(), request.getNewPassword());
            System.out.println("Password reset successful");
            return new ApiResponse<>(true, "Password reset successful");
        } catch (Exception e) {
            System.out.println("Error in reset password: " + e.getMessage());
            e.printStackTrace();
            return new ApiResponse<>(false, e.getMessage());
        }
    }

    @PutMapping("/user/role/{userid}")
    public ApiResponse<User> updateRole(@PathVariable Long userid, @RequestBody RoleUpdateRequest request, HttpServletRequest httpRequest) {
        try {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if (auth == null || !auth.isAuthenticated()) {
                return new ApiResponse<>(false, "Unauthorized");
            }

            Long currentUserid = extractUseridFromToken(httpRequest);
            if (!currentUserid.equals(userid)) {
                return new ApiResponse<>(false, "You can only update your own role");
            }

            User user = userService.updateRole(userid, request.getRole());
            return new ApiResponse<>(true, "Role updated successfully", user);
        } catch (Exception e) {
            return new ApiResponse<>(false, e.getMessage());
        }
    }

    @PutMapping("/user/update/{userid}")
    public ApiResponse<User> updateUser(@PathVariable Long userid, @RequestBody UserUpdateRequest request, HttpServletRequest httpRequest) {
        try {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if (auth == null || !auth.isAuthenticated()) {
                return new ApiResponse<>(false, "Unauthorized");
            }

            Long currentUserid = extractUseridFromToken(httpRequest);
            if (!currentUserid.equals(userid)) {
                return new ApiResponse<>(false, "You can only update your own profile");
            }

            User user = userService.updateUser(userid, request.getName());
            return new ApiResponse<>(true, "User updated successfully", user);
        } catch (Exception e) {
            return new ApiResponse<>(false, e.getMessage());
        }
    }

    private Long extractUseridFromToken(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            return jwtUtil.extractUserid(token);
        }
        throw new RuntimeException("Token not found");
    }
}
