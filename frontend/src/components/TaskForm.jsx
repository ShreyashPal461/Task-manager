import React, { useState } from 'react';
import { X, Send } from 'lucide-react';

const TaskForm = ({ onAdd, onClose }) => {
    const [title, setTitle] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim() || isSubmitting) return;

        try {
            setIsSubmitting(true);
            await onAdd(title.trim());
            onClose();
        } catch (err) {
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Create New Task</h2>
                    <X size={24} onClick={onClose} style={{ cursor: 'pointer', color: 'var(--text-muted)' }} />
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Task Name</label>
                        <input 
                            autoFocus
                            type="text" 
                            className="task-input"
                            placeholder="e.g. Design NFT Landing Page" 
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '1rem',
                                borderRadius: '12px',
                                border: '2px solid #edf2f7',
                                outline: 'none',
                                fontSize: '1rem',
                                transition: 'all 0.2s'
                            }}
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={!title.trim() || isSubmitting}
                        style={{
                            width: '100%',
                            padding: '1rem',
                            borderRadius: '12px',
                            border: 'none',
                            background: 'var(--primary)',
                            color: 'white',
                            fontWeight: '700',
                            fontSize: '1rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            opacity: (!title.trim() || isSubmitting) ? 0.6 : 1
                        }}
                    >
                        <Send size={18} />
                        <span>Create Task</span>
                    </button>
                </form>
            </div>
        </div>
    );
};

export default TaskForm;
