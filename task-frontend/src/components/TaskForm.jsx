import {useEffect, useState} from "react";
import "./TaskForm.css";
import {FaRegWindowClose, FaWindowClose} from "react-icons/fa";

export default function Taskform({ onSubmit, onClose, initialData=null }) {
    const [form, setForm] = useState({
        title: "",
        description: "",
        dueDate: "",
        priority: "MEDIUM",
        status: "OPEN"
    });

    useEffect(() => {
        if(initialData){
            setForm({
                title: initialData.title || "",
                description: initialData.description || "",
                dueDate: initialData.dueDate || "",
                priority: initialData.priority || "MEDIUM",
                status: initialData.status || "OPEN",
            });
        }
    }, [initialData]);

    function handleChange(e){
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        onSubmit(form);
    }

    const isEditing = !!initialData;

    const getMinDate = () => {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        return `${yyyy}-${mm}-${dd}`;
    }

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>{isEditing ? "Update Task" : "Create New Task"}</h2>
                    <button className="close-btn" onClick={onClose}>
                        <FaWindowClose />
                    </button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Title</label>
                        <input
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="Title"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <input
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            placeholder="Description"
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Due Date</label>
                            <input
                                type="date"
                                name="dueDate"
                                value={form.dueDate}
                                onChange={handleChange}
                                min={getMinDate()}
                            />
                        </div>

                        <div className="form-group">
                            <label>Priority</label>
                            <select
                                name="priority"
                                value={form.priority}
                                onChange={handleChange}
                                className="priority-select"
                            >
                                <option value="HIGH">HIGH</option>
                                <option value="MEDIUM">MEDIUM</option>
                                <option value="LOW">LOW</option>
                            </select>
                        </div>

                        {isEditing && (
                        <div className="form-group">
                            <label>Status</label>
                            <select
                                name="status"
                                value={form.status}
                                onChange={handleChange}
                            >
                                <option value="OPEN">OPEN</option>
                                <option value="COMPLETE">COMPLETE</option>
                            </select>
                        </div>
                        )}
                    </div>

                    <div className="modal-actions">
                        <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>

                        <button type="submit" className="submit-btn">
                            {isEditing ? "Save Changes" : "Create Task"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}