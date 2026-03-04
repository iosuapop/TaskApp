# Task Management Application

Full-stack task management system built with:

- **Frontend:** React + Vite
- **Backend:** Spring Boot 4 + Spring Data JPA
- **Database:** H2 (in-memory)

This project demonstrates a clean layered backend architecture combined with a modern React frontend client.

---

## 📌 Project Overview

The Task Management Application allows users to efficiently manage daily tasks through a clean and intuitive interface.

It follows a full-stack architecture:

Frontend (React) → REST API (Spring Boot) → H2 Database

The frontend consumes the backend REST endpoints and provides a responsive UI for task operations.

---

## Application Preview


Then reference them like this:

### Dashboard View (Computer)
![Dashboard(Computer)](./assets/dashboard-computer.png)

### Create Task Modal
![Create Task](./assets/form-computer.png)

### Dashboard View (Phone)
![Dashboard(Phone)](./assets/dashboard-phone.png)


## 🚀 Core Functionality

### Task Operations

- **Create** – Modal form with title, description, due date, and priority
- **Read** – View all tasks with status indicators
- **Update** – Edit existing tasks with pre-filled forms
- **Delete** – Remove tasks with confirmation dialog
- **Toggle Complete** – Quickly mark tasks as completed

## Architecture Overview

### Backend
- Layered architecture (Controller → Service → Repository → Entity)
- DTO-based request/response handling
- Validation with Jakarta Bean Validation
- Global exception handling
- In-memory H2 database

### Frontend
- Component-based architecture
- Custom hooks for state management
- API abstraction layer
- Environment-based configuration
- Responsive UI

## Project Structure
```bash
root/
├── task-frontend/ # React + Vite client
├── task-backend/ # Spring Boot REST API
└── README.md # Project overview (this file)
```

## How to Run

Each module contains its own detailed setup instructions:

- See `/task-backend/README.md` for backend setup
- See `/task-frontend/README.md` for frontend setup

## 🎯 Purpose of the Project

This application was built to learn:

- Full-stack development skills
- RESTful API design
- Clean backend architecture
- Modern frontend development with React
- Integration between frontend and backend services

