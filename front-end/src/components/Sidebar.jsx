import React, { useState, useEffect } from 'react';
import {
        HomeIcon,
        LayersIcon,
        BarChartIcon,
        CalendarIcon,
        SettingsIcon,
        UserIcon,
        ChevronsLeftIcon,
} from './icons/AnimatedIcons';

const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <HomeIcon size={17} /> },
        { id: 'subscriptions', label: 'Subscriptions', icon: <LayersIcon size={17} /> },
        { id: 'analytics', label: 'Analytics', icon: <BarChartIcon size={17} /> },
        { id: 'calendar', label: 'Calendar', icon: <CalendarIcon size={17} /> }
];

const getInitials = (name) => {
        if (!name) return 'U';
        const parts = name.trim().split(' ');
        if (parts.length > 1) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
        return name.substring(0, 2).toUpperCase();
};

export default function Sidebar({ sidebarCollapsed, setSidebarCollapsed, activePage, setActivePage }) {
        const [user, setUser] = useState({ name: '', mail: '' });

        useEffect(() => {
                const storedUser = localStorage.getItem('kept_user');
                if (storedUser) setUser(JSON.parse(storedUser));
        }, [activePage]); // re-read when page changes so edits in Profile reflect immediately

        return (
                <aside className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
                        <div className="brand">
                                <div className="brand-mark">K</div>
                                <div className="brand-name">Kept</div>
                        </div>
                        <div className="nav-group">
                                <div className="nav-label">Menu</div>
                                {navItems.map(item => (
                                        <button key={item.id} className={`nav-item ${activePage === item.id ? 'active' : ''}`} onClick={() => setActivePage(item.id)}>
                                                {item.icon}
                                                <span className="label">{item.label}</span>
                                        </button>
                                ))}
                        </div>
                        <div className="nav-group">
                                <div className="nav-label">You</div>
                                <button className={`nav-item ${activePage === 'settings' ? 'active' : ''}`} onClick={() => setActivePage('settings')}>
                                        <SettingsIcon size={17} />
                                        <span className="label">Settings</span>
                                </button>
                                <button className={`nav-item ${activePage === 'profile' ? 'active' : ''}`} onClick={() => setActivePage('profile')}>
                                        <UserIcon size={17} />
                                        <span className="label">Profile</span>
                                </button>
                        </div>
                        <div className="sidebar-spacer"></div>
                        <button className="collapse-btn" onClick={() => setSidebarCollapsed(!sidebarCollapsed)}>
                                <ChevronsLeftIcon size={16} />
                                <span className="label">Collapse</span>
                        </button>
                        <div className="user-chip">
                                <div className="avatar">{getInitials(user.name)}</div>
                                <div className="who"><div className="n">{user.name}</div><div className="e">{user.mail}</div></div>
                        </div>
                </aside>
        );
}
