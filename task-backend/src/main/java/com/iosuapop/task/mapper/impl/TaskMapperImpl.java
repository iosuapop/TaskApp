package com.iosuapop.task.mapper.impl;

import com.iosuapop.task.domain.CreateTaskRequest;
import com.iosuapop.task.domain.UpdateTaskRequest;
import com.iosuapop.task.domain.dto.CreateTaskRequestDto;
import com.iosuapop.task.domain.dto.TaskDto;
import com.iosuapop.task.domain.dto.UpdateTaskRequestDto;
import com.iosuapop.task.domain.entity.Task;
import com.iosuapop.task.mapper.TaskMapper;
import org.springframework.stereotype.Component;

@Component
public class TaskMapperImpl implements TaskMapper {
    @Override
    public CreateTaskRequest fromDto(CreateTaskRequestDto dto) {
        return new CreateTaskRequest(
                dto.title(),
                dto.description(),
                dto.dueDate(),
                dto.priority());
    }

    public UpdateTaskRequest fromDto(UpdateTaskRequestDto dto) {
        return new UpdateTaskRequest(
                dto.title(),
                dto.description(),
                dto.dueDate(),
                dto.status(),
                dto.priority());
    }

    @Override
    public TaskDto toDto(Task task) {
        return new TaskDto(
                task.getId(),
                task.getTitle(),
                task.getDescription(),
                task.getDueDate(),
                task.getPriority(),
                 task.getStatus());
    }
}
