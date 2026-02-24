package com.todo.service;

import com.todo.dto.TaskRequest;
import com.todo.model.Task;
import com.todo.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {

    @Autowired
    private TaskRepository taskRepository;

    public Task createTask(Long userid, TaskRequest request) {
        Task task = new Task();
        task.setUserid(userid);
        task.setTask_name(request.getTask_name());
        task.setDescription(request.getDescription());
        task.setDue_date(request.getDue_date());

        if (request.getStatus() != null) {
            task.setStatus(Task.Status.valueOf(request.getStatus()));
        }

        if (request.getPriority() != null) {
            task.setPriority(Task.Priority.valueOf(request.getPriority()));
        }

        return taskRepository.save(task);
    }

    public List<Task> getTasksByUser(Long userid) {
        return taskRepository.findByUserid(userid);
    }

    public Task getTaskById(Long taskid) {
        return taskRepository.findById(taskid)
                .orElseThrow(() -> new RuntimeException("Task not found"));
    }

    public Task updateTask(Long taskid, Long userid, TaskRequest request) {
        Task task = getTaskById(taskid);

        if (!task.getUserid().equals(userid)) {
            throw new RuntimeException("Unauthorized: You can only update your own tasks");
        }

        if (request.getTask_name() != null) {
            task.setTask_name(request.getTask_name());
        }

        if (request.getDescription() != null) {
            task.setDescription(request.getDescription());
        }

        if (request.getDue_date() != null) {
            task.setDue_date(request.getDue_date());
        }

        if (request.getStatus() != null) {
            task.setStatus(Task.Status.valueOf(request.getStatus()));
        }

        if (request.getPriority() != null) {
            task.setPriority(Task.Priority.valueOf(request.getPriority()));
        }

        return taskRepository.save(task);
    }

    public void deleteTask(Long taskid, Long userid) {
        Task task = getTaskById(taskid);

        if (!task.getUserid().equals(userid)) {
            throw new RuntimeException("Unauthorized: You can only delete your own tasks");
        }

        taskRepository.deleteById(taskid);
    }
}
