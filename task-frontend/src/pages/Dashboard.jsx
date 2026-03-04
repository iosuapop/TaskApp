import { useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import {useTasks} from "../hooks/useTasks.js";
import { FaCalendarDay, FaCalendarAlt, FaList, FaCheckCircle} from "react-icons/fa";
import "./Dashboard.css"

export default function Dashboard() {
    const { tasks, loading, error, create, update, remove } = useTasks();
    const [showModal, setShowModal] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [notification, setNotification] = useState({show: false, message: "" });

    const today = new Date().toISOString().split('T')[0];
    const todayTasks = tasks.filter(task => task.dueDate === today && task.status !== "COMPLETE").length;
    const scheduledTasks = tasks.filter(task => task.dueDate && task.dueDate >= today && task.status !== "COMPLETE").length;
    const allTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.status === "COMPLETE").length;

    function showNotification(message) {
        setNotification({show: true, message});
        setTimeout(() => {
            setNotification({show: false, message: ""});
        }, 2000);
    }

    async function handleCreate(taskData){
        try{
            await create({ ...taskData, status: taskData.status || "OPEN"});
            setShowModal(false);
            showNotification("Task created successfully!");
        }catch (err){
            console.error(err);
            showNotification("Failed to create task");
        }
    }

    async function handleUpdate(taskData){
        try{
            await update(editingTask.id, taskData);
            setShowModal(false);
            setEditingTask(null);
            showNotification("Task updated successfully!");
        }catch (err){
            console.error(err);
            showNotification("Failed to updated task");
        }
    }

    async function handleDelete(id){
        try{
            await remove(id);
            showNotification("Task deleted successfully!");
        }catch (err){
            console.error(err);
            showNotification("Failed to deleted task");
        }
    }

    async function handleToggleComplete(id, task) {
        try{
            const newStatus = task.status === "COMPLETE" ? "OPEN" : "COMPLETE";
            await update(id, { ...task, status: newStatus});
            showNotification(`Task marked as ${newStatus === "COMPLETE" ? "complete" : "open"}`);
        }catch (err){
            console.error(err);
            showNotification("Failed to update task status");
        }
    }

    function handleEdit(task) {
        setEditingTask(task);
        setShowModal(true);
    }

    function handleCloseModal(){
        setShowModal(false);
        setEditingTask(null);
    }


    if (loading) return <div className="loading">Loading...</div>
    if(error) return <div className="error">{error}</div>

    return (
        <div className="dashboard">
            {notification.show && (
                <div className="notification">
                    {notification.message}
                </div>
            )}
        <div className="dashboard-container">
            <div className="sidebar">
                <h1 className="app-title">Task App</h1>

                <div className="stats-cards">
                    <div className="stat-card">
                        <div className="stat-icon today">
                            <FaCalendarDay />
                        </div>
                        <div className="stat-info">
                            <span className="stat-label">Today</span>
                            <span className="stat-value">{todayTasks}</span>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon scheduled">
                            <FaCalendarAlt />
                        </div>
                        <div className="stat-info">
                            <span className="stat-label">Scheduled</span>
                            <span className="stat-value">{scheduledTasks}</span>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon all">
                            <FaList />
                        </div>
                        <div className="stat-info">
                            <span className="stat-label">All</span>
                            <span className="stat-value">{allTasks}</span>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon complete">
                            <FaCheckCircle />
                        </div>
                        <div className="stat-info">
                            <span className="stat-label">Completed</span>
                            <span className="stat-value">{completedTasks}</span>
                        </div>
                    </div>
                </div>

                <button className="create-task-btn" onClick={() => setShowModal(true)}>
                    + Create Task
                </button>
            </div>

            <div className="main-content">
                <h2>Your Tasks</h2>
                <TaskList
                    tasks={tasks}
                    onDelete={handleDelete}
                    onEdit={handleEdit}
                    onToggleComplete={handleToggleComplete}
                    />
            </div>
        </div>

    {
        showModal && (
            <TaskForm
                onSubmit={editingTask ? handleUpdate : handleCreate}
                onClose={handleCloseModal}
                initialData={editingTask}
                />
        )
    }
        </div>
    );
}