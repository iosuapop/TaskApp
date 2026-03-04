package com.iosuapop.task.service.impl;

import com.iosuapop.task.domain.CreateTaskRequest;
import com.iosuapop.task.domain.UpdateTaskRequest;
import com.iosuapop.task.domain.entity.Task;
import com.iosuapop.task.domain.entity.TaskStatus;
import com.iosuapop.task.exception.TaskNotFoundException;
import com.iosuapop.task.repository.TaskRepository;
import com.iosuapop.task.service.TaskService;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
public class TaskServiceImpl implements TaskService {

    private final TaskRepository taskRepository;

    public TaskServiceImpl(TaskRepository taskRepository){
        this.taskRepository = taskRepository;
    }

    @Override
    public Task createTask(CreateTaskRequest request) {
        Instant now = Instant.now();

        Task task = new Task(
                null, request.title(), request.description(), request.dueDate(), TaskStatus.OPEN, request.priority(), now, now
        );

        return taskRepository.save(task);
    }

    @Override
    public List<Task> getTasks() {
        return taskRepository.findAll(Sort.by(Sort.Direction.ASC, "created"));
    }

    @Override
    public Task updateTask(UUID taskId, UpdateTaskRequest request) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new TaskNotFoundException(taskId));

        Instant now = Instant.now();

        task.setTitle(request.title());
        task.setDescription(request.description());
        task.setDueDate(request.dueDate());
        task.setStatus(request.status());
        task.setPriority(request.priority());
        task.setUpdated(now);

        return taskRepository.save(task);
    }

    @Override
    public void deleteTask(UUID taskId) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new TaskNotFoundException(taskId));

        taskRepository.deleteById(task.getId());
        return;
    }

}
