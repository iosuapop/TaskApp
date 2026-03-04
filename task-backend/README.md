# Task Management App – Backend

Backend service for the Task Management Application built with **Spring Boot 4** and **Spring Data JPA**.

This application exposes a REST API

## System Requirements

- Java 25
- Maven Wrapper

## 📌 Project Overview

This backend provides:

- Full CRUD operations for tasks
- Validation using Jakarta Bean Validation
- Centralized exception handling
- DTO-based request/response architecture
- JPA persistence with H2 in-memory database
- Clean separation of concerns

## 🚀 Running the Application

### Using Maven Wrapper

```bash
./mvnw spring-boot:run
```

### Application URL
By default, the application runs on:
```env
http://localhost:8080
```

### H2 Database Console
Since the project uses an in-memory H2 database, you can access the console at:
```env
http://localhost:8080/h2-console
```

## Architecture

The project follows a layered architecture: Controller → Service → Repository → Entity

### Project Layers
```bash
task/
├── config
├── controller/ – REST controllers and global exception handling
├── domain/dto/ – Data Transfer Objects
├── domain/entity/ – JPA entities and enums
├── exception/ – Custom exceptions
├── mapper/ – Entity ↔ DTO mapping
├── repository/ – JPA repository interfaces
├── service/ – Business logic layer
└──TaskAppApplication - Start point
```

### API Endpoints

| Method | Endpoint    | Description     |
| ------ | ----------- | --------------- |
| GET    | /tasks      | Get all tasks   |
| GET    | /tasks/{id} | Get task by ID  |
| POST   | /tasks      | Create new task |
| PUT    | /tasks/{id} | Update task     |
| DELETE | /tasks/{id} | Delete task     |

### Domain Model
Task Entity
The Task entity includes:
```bash
UUID id
String title
String description
Enum priority
Enum status
```

Enums
```bash
TaskPriority (HIGH, MEDIUM, LOW)
```
```bash
TaskStatus (OPEN, COMPLETE)
````

# Configuration

Main configuration file:
```env
src/main/resources/application.properties
```

## 🛠 Technologies Used

- Java 25
- Spring Boot 4
- Spring Web MVC
- Spring Data JPA
- Jakarta Validation
- H2 Database (in-memory)
- Maven
