import {TaskItem} from "./TaskItem.jsx";

export default function TaskList({ tasks, onDelete, onEdit, onToggleComplete }) {

    return (
        <div className="task-list">
            {tasks.length === 0 ? (
                <p className="no-tasks">No tasks yet. Create your first task!</p>
            ) : (
                tasks.map(task => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        onEdit={onEdit}
                        onDelete={onDelete}
                        onToggleComplete={onToggleComplete}/>
                ))
            )}
        </div>
    );
}