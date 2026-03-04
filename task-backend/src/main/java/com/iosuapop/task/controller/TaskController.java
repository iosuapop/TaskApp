package com.iosuapop.task.controller;

import com.iosuapop.task.domain.CreateTaskRequest;
import com.iosuapop.task.domain.UpdateTaskRequest;
import com.iosuapop.task.domain.dto.CreateTaskRequestDto;
import com.iosuapop.task.domain.dto.TaskDto;
import com.iosuapop.task.domain.dto.UpdateTaskRequestDto;
import com.iosuapop.task.domain.entity.Task;
import com.iosuapop.task.mapper.TaskMapper;
import com.iosuapop.task.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping(path ="/api/v1/tasks")
public class TaskController {

    private final TaskService taskService;
    private final TaskMapper taskMapper;


    public TaskController(TaskService taskService, TaskMapper taskMapper) {
        this.taskService = taskService;
        this.taskMapper = taskMapper;
    }

    @PostMapping
    public ResponseEntity<TaskDto> createTask(
            @Valid @RequestBody CreateTaskRequestDto createTaskRequestDto
    ){
        CreateTaskRequest createTaskRequest = taskMapper.fromDto(createTaskRequestDto);
        Task task =  taskService.createTask(createTaskRequest);
        TaskDto createdTaskDto = taskMapper.toDto(task);
        return new ResponseEntity<>(createdTaskDto, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<TaskDto>> getTasks(){
        List<Task> tasks =  taskService.getTasks();
        List<TaskDto> tasksDto = tasks.stream().map(taskMapper::toDto).toList();
//        return new ResponseEntity<>(tasksDto, HttpStatus.OK);
        return ResponseEntity.ok(tasksDto);
    }

    @PutMapping(path = "/{taskId}")
    public ResponseEntity<TaskDto> updateTask(
            @PathVariable UUID taskId,
            @Valid @RequestBody UpdateTaskRequestDto updateTaskRequestDto
    ){
        UpdateTaskRequest updateTaskRequest = taskMapper.fromDto(updateTaskRequestDto);
        Task task =  taskService.updateTask(taskId, updateTaskRequest);
        TaskDto updatedTaskDto = taskMapper.toDto(task);
        return ResponseEntity.ok(updatedTaskDto);
    }

    @DeleteMapping(path = "/{taskId}")
    public ResponseEntity<Void> deleteTask(
            @PathVariable UUID taskId
    ){
        taskService.deleteTask(taskId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
