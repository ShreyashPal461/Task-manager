import React from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';

const Header = () => {
    return (
        <header className="header-row">
            <div>
                <h1 style={{ fontSize: '1.8rem', fontWeight: '700' }}>Hello, Jennifer!</h1>
                <p style={{ color: 'var(--text-muted)' }}>Check your progress today.</p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div className="search-bar">
                    <Search size={18} color="var(--text-muted)" />
                    <input type="text" placeholder="Search tasks..." />
                </div>

                <div style={{ position: 'relative', cursor: 'pointer' }}>
                    <Bell size={20} color="var(--text-main)" />
                    <div style={{ position: 'absolute', top: '-2px', right: '-2px', width: '8px', height: '8px', backgroundColor: '#ef4444', borderRadius: '50%', border: '2px solid white' }}></div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer" alt="avatar" style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#e2e8f0' }} />
                    <ChevronDown size={16} />
                </div>
            </div>
        </header>
    );
};

export default Header;
