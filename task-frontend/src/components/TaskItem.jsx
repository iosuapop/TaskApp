import "./TaskItem.css";
import {
    FaCalendarDay,
    FaCheck,
    FaEdit,
    FaRegFlag,
    FaRegTrashAlt,
} from "react-icons/fa";

export function TaskItem({task, onDelete, onEdit, onToggleComplete}) {
    const isCompleted = task.status === "COMPLETE";

    const getDueDateDisplay = () => {
        if(!task.dueDate) return 'No date';

        const today = new Date().toISOString().split('T')[0];
        if(task.dueDate === today)
            return 'Today';

        return task.dueDate;
    }
    return (
        <div className={`task-item ${isCompleted ? 'complete' : ''}`}>
            <div className="task-checkbox" onClick={() => onToggleComplete(task.id, task)}>
                {isCompleted ? (
                    <span className="checkbox completed">
                        <FaCheck />
                    </span>
                ) : (
                    <span className="checkbox"></span>
                )}
            </div>

            <div className="task-content">
                <h3 className="task-title">{task.title}</h3>
                <p className="task-description">{task.description}</p>
                <div className="task-meta">
                    <span className={`priority-${task.priority.toLowerCase()}`}>
                        <FaRegFlag />
                        {' ' + task.priority}
                    </span>
                    <span className="due-date">
                        <FaCalendarDay />
                        {getDueDateDisplay()}</span>
                </div>
            </div>

            <div className="task-actions">
                <button className="edit-btn" onClick={() => onEdit(task)}>
                    <FaEdit />
                </button>
                <button className="delete-btn" onClick={() => onDelete(task.id)}>
                    <FaRegTrashAlt />
                    ️️</button>
            </div>
        </div>
    );
}