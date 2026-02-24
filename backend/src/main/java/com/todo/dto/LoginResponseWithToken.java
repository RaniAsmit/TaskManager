package com.todo.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LoginResponseWithToken {
    private String token;
    private Long userid;
    private String name;
    private String email;
    private String role;
}
