import React from 'react';
import { Trash2, CheckCircle2, Circle, MoreHorizontal } from 'lucide-react';

const TaskItem = ({ task, onToggle, onDelete }) => {
    // Generate some mock data for UI fidelity to match the image
    const colors = ['#ed8936', '#9f7aea', '#4299e1', '#48bb78'];
    const accentColor = colors[Math.abs(task.id.charCodeAt(0)) % colors.length];

    return (
        <div className={`task-card ${task.completed ? 'completed' : ''}`}>
            <div className="card-top">
                <span className="task-category" style={{ backgroundColor: `${accentColor}15`, color: accentColor }}>
                    Project
                </span>
                <button className="delete-btn" onClick={() => onDelete(task.id)}>
                    <Trash2 size={16} />
                </button>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div 
                    className={`checkbox ${task.completed ? 'checked' : ''}`}
                    onClick={() => onToggle(task.id, !task.completed)}
                    style={{ marginTop: '3px' }}
                >
                    {task.completed ? (
                        <CheckCircle2 size={18} color="white" />
                    ) : (
                        <Circle size={18} color="var(--text-muted)" />
                    )}
                </div>
                
                <h3 className="task-content" style={{ fontSize: '1.1rem', fontWeight: '600', lineHeight: '1.4' }}>
                    {task.title}
                </h3>
            </div>

            <div className="card-bottom">
                <div className="avatar-group">
                    <img className="avatar-mini" src="https://i.pravatar.cc/150?u=a" alt="u1" />
                    <img className="avatar-mini" src="https://i.pravatar.cc/150?u=b" alt="u2" />
                    <div className="avatar-mini" style={{ fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700' }}>+3</div>
                </div>
                
                <div style={{ color: 'var(--text-muted)', display: 'flex', gap: '8px' }}>
                    <MoreHorizontal size={18} />
                </div>
            </div>
        </div>
    );
};

export default TaskItem;
