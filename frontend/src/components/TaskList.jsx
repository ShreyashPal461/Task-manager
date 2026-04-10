import React from 'react';
import TaskItem from './TaskItem';
import { ClipboardList, CheckCircle } from 'lucide-react';

const TaskList = ({ tasks, filter, onToggle, onDelete }) => {
    const visibleTasks = tasks.filter(t => {
        if (filter === 'active') return !t.completed;
        if (filter === 'completed') return t.completed;
        return true;
    });

    if (visibleTasks.length === 0) {
        return (
            <div className="status-msg">
                {filter === 'completed' ? (
                    <>
                        <ClipboardList size={40} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                        <p>No completed tasks yet.</p>
                    </>
                ) : filter === 'active' ? (
                    <>
                        <CheckCircle size={40} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                        <p>All caught up! No active tasks.</p>
                    </>
                ) : (
                    <>
                        <ClipboardList size={40} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                        <p>Your list is empty. Time to add some goals!</p>
                    </>
                )}
            </div>
        );
    }

    return (
        <div className="task-grid">
            {visibleTasks.map(task => (
                <TaskItem 
                    key={task.id} 
                    task={task} 
                    onToggle={onToggle} 
                    onDelete={onDelete} 
                />
            ))}
        </div>
    );
};

export default TaskList;
