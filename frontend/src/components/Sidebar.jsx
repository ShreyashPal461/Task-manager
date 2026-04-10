import React from 'react';
import { Home, ClipboardList, Layout, Settings, LogOut, Briefcase } from 'lucide-react';

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <div className="logo-area">
                <div style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '10px', borderRadius: '12px' }}>
                    <Layout size={24} />
                </div>
                <span>Taskose</span>
            </div>

            <nav className="nav-group">
                <div className="nav-item active">
                    <Home size={20} />
                    <span>Dashboard</span>
                </div>
                <div className="nav-item">
                    <Briefcase size={20} />
                    <span>Projects</span>
                </div>
                <div className="nav-item">
                    <ClipboardList size={20} />
                    <span>Tasks</span>
                </div>
                <div className="nav-item">
                    <Settings size={20} />
                    <span>Settings</span>
                </div>
            </nav>

            <div style={{ marginTop: 'auto' }} className="nav-item">
                <LogOut size={20} />
                <span>Logout</span>
            </div>
        </aside>
    );
};

export default Sidebar;
