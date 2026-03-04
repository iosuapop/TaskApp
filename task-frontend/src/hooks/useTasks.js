import { useEffect, useState } from "react";
import * as api from "../api/taskApi";

export function useTasks() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    async function load(){
        try{
            setLoading(true);
            const data = await api.getTasks();
            setTasks(data);
        } catch (err){
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    async function create(task) {
        await api.createTask(task);
        await load();
    }

    async function update(id, task) {
        await api.updateTask(id, task);
        await load();
    }

    async function remove(id) {
        await api.deleteTask(id);
        await load();
    }

    useEffect(() => {
        load();
    }, []);

    return { tasks, loading, error, create, update, remove };
}