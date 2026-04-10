import React, { useState, useMemo } from 'react';
import { useTasks } from './hooks/useTasks';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import ProgressRing from './components/ProgressRing';
import { Plus } from 'lucide-react';
import './App.css';

function App() {
    const { tasks, loading, error, addTask, toggleTask, removeTask } = useTasks();
    const [filter, setFilter] = useState('all');
    const [isFormOpen, setIsFormOpen] = useState(false);

    const stats = useMemo(() => {
        const total = tasks.length;
        const completed = tasks.filter(t => t.completed).length;
        const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
        return { total, completed, percent };
    }, [tasks]);

    return (
        <div className="dashboard">
            <Sidebar />

            <main className="main-area">
                <Header />

                <section className="progress-section">
                    <div className="card-indigo">
                        <div>
                            <h3 style={{ fontSize: '1.8rem', fontWeight: '700' }}>Taskose Progress</h3>
                            <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>You've completed {stats.completed} tasks today.<br/>Keep it up!</p>
                        </div>
                        <ProgressRing radius={60} stroke={6} progress={stats.percent} />
                    </div>

                    <div style={{ background: '#fef3c7', padding: '2rem', borderRadius: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <h3 style={{ color: '#92400e', fontSize: '1.4rem', fontWeight: '700' }}>Daily Tip</h3>
                        <p style={{ color: '#b45309', fontSize: '0.95rem', marginTop: '0.5rem' }}>Break large tasks into smaller steps to maintain momentum.</p>
                    </div>
                </section>

                <div className="section-title">
                    <h2>Current Tasks</h2>
                    <div className="filter-group" style={{ display: 'flex', gap: '1rem' }}>
                        {['all', 'active', 'completed'].map(f => (
                            <span 
                                key={f}
                                className={`view-all ${filter === f ? 'active' : ''}`}
                                onClick={() => setFilter(f)}
                                style={{ color: filter === f ? 'var(--primary)' : 'var(--text-muted)', fontWeight: filter === f ? '700' : '400' }}
                            >
                                {f.charAt(0).toUpperCase() + f.slice(1)}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="main-content">
                    {loading && tasks.length === 0 ? (
                        <div className="status-msg">Fetching your dashboard...</div>
                    ) : (
                        <TaskList 
                            tasks={tasks} 
                            filter={filter}
                            onToggle={toggleTask}
                            onDelete={removeTask}
                        />
                    )}
                </div>
            </main>

            <button className="add-fab" onClick={() => setIsFormOpen(true)}>
                <Plus size={32} />
            </button>

            {isFormOpen && (
                <TaskForm 
                    onAdd={addTask} 
                    onClose={() => setIsFormOpen(false)} 
                />
            )}
        </div>
    );
}

export default App;
