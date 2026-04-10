import { useState, useEffect, useCallback } from 'react';
import * as api from '../api';

/**
 * Custom hook for managing tasks state and API interactions.
 * Demonstrates a modular approach to state management.
 */
export const useTasks = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchTasks = useCallback(async () => {
        try {
            setLoading(true);
            const { data } = await api.getTasks();
            setTasks(data);
            setError(null);
        } catch (err) {
            setError('Failed to fetch tasks. Ensure the server is running.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    const addTask = async (title) => {
        try {
            const { data } = await api.createTask(title);
            setTasks(prev => [...prev, data]);
            return data;
        } catch (err) {
            console.error('Error adding task:', err);
            throw err;
        }
    };

    const toggleTask = async (id, completed) => {
        try {
            const { data } = await api.updateTask(id, { completed });
            setTasks(prev => prev.map(t => t.id === id ? data : t));
        } catch (err) {
            console.error('Error updating task:', err);
            throw err;
        }
    };

    const removeTask = async (id) => {
        try {
            await api.deleteTask(id);
            setTasks(prev => prev.filter(t => t.id !== id));
        } catch (err) {
            console.error('Error deleting task:', err);
            throw err;
        }
    };

    return {
        tasks,
        loading,
        error,
        addTask,
        toggleTask,
        removeTask,
        refresh: fetchTasks
    };
};
