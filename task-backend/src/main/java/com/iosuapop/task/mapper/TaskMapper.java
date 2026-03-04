package com.iosuapop.task.mapper;

import com.iosuapop.task.domain.CreateTaskRequest;
import com.iosuapop.task.domain.UpdateTaskRequest;
import com.iosuapop.task.domain.dto.CreateTaskRequestDto;
import com.iosuapop.task.domain.dto.TaskDto;
import com.iosuapop.task.domain.dto.UpdateTaskRequestDto;
import com.iosuapop.task.domain.entity.Task;

public interface TaskMapper {
    CreateTaskRequest fromDto(CreateTaskRequestDto dto);

    UpdateTaskRequest fromDto(UpdateTaskRequestDto dto);

    TaskDto toDto(Task task);
}
