package com.iosuapop.task.domain.dto;

import com.iosuapop.task.domain.entity.TaskPriority;
import com.iosuapop.task.domain.entity.TaskStatus;

import java.time.LocalDate;
import java.util.UUID;

public record TaskDto(
        UUID id,
        String title,
        String description,
        LocalDate dueDate,
        TaskPriority priority,
        TaskStatus status
) {
}
