# Task Management App - Frontend

Frontend client of task management application built with **React** and **Vite**.


## System Requirements

- Node.js 18+
- npm

## 📌 Project Overview

A modern, responsive task management application built with React and Vite. This frontend application provides an intuitive interface for managing daily tasks with features like task creation, updating, deletion, and status tracking.

## 🚀 Installation & Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd task-app-frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create the .env file
Create a file named .env in the root directory and add:
```env
VITE_API_URL=http://localhost:5000/api/v1
```

### 4. Run the application (development mode)
```bash
npm run dev
```

The application will run at:
```bash
http://localhost:5173
```

## Project Structure
```bash
src/
├── api/          # API calls
├── components/   # React components
├── hooks/        # Custom hooks CRUD operations
├── pages/        # Pages
└── App.jsx       # Main component
```

### UI Components
- **Statistics Cards**: 4 cards displaying task counts
- **Task Items**: Each task shows title, description, priority badge, due date
- **Action Buttons**: Create, Edit and delete buttons with icons
- **Status Indicator**: Green border and checkmark for completed tasks
- **Priority Badges**: Color-coded (red/yellow/green) with flag icon

### Data Flow
1. User interacts with UI
2. Custom hook `useTasks` manages state
3. API calls to backend
4. Automatic UI refresh after operations
5. Toast notifications for feedback

## State Management
Custom hook `useTasks` handles:
- Loading states
- Error handling
- Data fetching
- CRUD operations
- Automatic data refresh

## API Integration
The application communicates with a REST backend. Available endpoints:
- GET /tasks - fetch all tasks
- POST /tasks - create new task
- PUT /tasks/:id - update task
- DELETE /tasks/:id - delete task

```bash
{
  "id": "string",
  "title": "string",
  "description": "string",
  "dueDate": "string",
  "priority": "HIGH | MEDIUM | LOW",
  "status": "OPEN | COMPLETE"
}
```

## 🛠 Technologies Used

- React
- Vite
- React Icons
- CSS