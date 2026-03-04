package com.iosuapop.task.service;

import com.iosuapop.task.domain.CreateTaskRequest;
import com.iosuapop.task.domain.UpdateTaskRequest;
import com.iosuapop.task.domain.entity.Task;

import java.util.List;
import java.util.UUID;

public interface TaskService {
    Task createTask(CreateTaskRequest request);
    List<Task> getTasks();
    Task updateTask(UUID id, UpdateTaskRequest request);
    void deleteTask(UUID taskId);
}
