package com.todo.controller;

import com.todo.dto.ApiResponse;
import com.todo.dto.TaskRequest;
import com.todo.model.Task;
import com.todo.security.JwtUtil;
import com.todo.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    @Autowired
    private TaskService taskService;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping
    public ApiResponse<Task> createTask(@RequestBody TaskRequest request, HttpServletRequest httpRequest) {
        try {
            Long userid = getCurrentUserid(httpRequest);
            Task task = taskService.createTask(userid, request);
            return new ApiResponse<>(true, "Task created successfully", task);
        } catch (Exception e) {
            return new ApiResponse<>(false, e.getMessage());
        }
    }

    @GetMapping
    public ApiResponse<List<Task>> getAllTasks(HttpServletRequest httpRequest) {
        try {
            Long userid = getCurrentUserid(httpRequest);
            List<Task> tasks = taskService.getTasksByUser(userid);
            return new ApiResponse<>(true, "Tasks retrieved successfully", tasks);
        } catch (Exception e) {
            return new ApiResponse<>(false, e.getMessage());
        }
    }

    @PutMapping("/{taskid}")
    public ApiResponse<Task> updateTask(@PathVariable Long taskid, @RequestBody TaskRequest request, HttpServletRequest httpRequest) {
        try {
            Long userid = getCurrentUserid(httpRequest);
            Task task = taskService.updateTask(taskid, userid, request);
            return new ApiResponse<>(true, "Task updated successfully", task);
        } catch (Exception e) {
            return new ApiResponse<>(false, e.getMessage());
        }
    }

    @DeleteMapping("/{taskid}")
    public ApiResponse<Void> deleteTask(@PathVariable Long taskid, HttpServletRequest httpRequest) {
        try {
            Long userid = getCurrentUserid(httpRequest);
            taskService.deleteTask(taskid, userid);
            return new ApiResponse<>(true, "Task deleted successfully");
        } catch (Exception e) {
            return new ApiResponse<>(false, e.getMessage());
        }
    }

    private Long getCurrentUserid(HttpServletRequest request) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated()) {
            throw new RuntimeException("Unauthorized");
        }

        String authHeader = request.getHeader("Authorization");
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            return jwtUtil.extractUserid(token);
        }

        throw new RuntimeException("Token not found");
    }
}
