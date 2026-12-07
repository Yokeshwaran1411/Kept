import React, { useState, useRef, useEffect } from 'react';
import NotificationDrawer from './NotificationDrawer';
import {
        SearchIcon,
        SunIcon,
        MoonIcon,
        BellIcon,
        UserIcon,
        LogOutIcon,
} from './icons/AnimatedIcons';

const getInitials = (name) => {
        if (!name) return 'U';
        const parts = name.trim().split(' ');
        if (parts.length > 1) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
        return name.substring(0, 2).toUpperCase();
};

export default function Topbar({ 
        theme, 
        toggleTheme, 
        setActivePage, 
        onLogout, 
        notifications = [], 
        onClearNotifications,
        onMarkAsRead
}) {
        const [menuOpen, setMenuOpen] = useState(false);
        const [notifOpen, setNotifOpen] = useState(false);
        const [user, setUser] = useState({ name: '', mail: '' });
        const menuRef = useRef();
        const notifRef = useRef();

        const unreadCount = notifications.filter(n => !n.read).length;

        useEffect(() => {
                const storedUser = localStorage.getItem('kept_user');
                if (storedUser) setUser(JSON.parse(storedUser));
        }, []);

        useEffect(() => {
                const handleClickOutside = (e) => {
                        if (menuRef.current && !menuRef.current.contains(e.target)) {
                                setMenuOpen(false);
                        }
                        if (notifRef.current && !notifRef.current.contains(e.target)) {
                                setNotifOpen(false);
                        }
                };
                document.addEventListener('mousedown', handleClickOutside);
                return () => document.removeEventListener('mousedown', handleClickOutside);
        }, []);

        return (
                <div className="topbar">
                        <div className="search">
                                <SearchIcon size={15} />
                                Search subscriptions…
                        </div>
                        <div className="topbar-right">
                                <button className="icon-btn" title="Toggle Theme" onClick={toggleTheme}>
                                        {theme === 'dark' ? (
                                                <SunIcon size={17} />
                                        ) : (
                                                <MoonIcon size={17} />
                                        )}
                                </button>

                                {/* Notification Dropdown Trigger */}
                                <div style={{ position: 'relative' }} ref={notifRef}>
                                        <button 
                                                className={`icon-btn notif-bell-btn ${unreadCount > 0 ? 'has-unread' : ''}`} 
                                                title="Notifications"
                                                onClick={() => setNotifOpen(!notifOpen)}
                                        >
                                                <BellIcon size={17} />
                                                {unreadCount > 0 && (
                                                        <span className="notif-badge-dot">{unreadCount > 9 ? '9+' : unreadCount}</span>
                                                )}
                                        </button>

                                        <NotificationDrawer
                                                isOpen={notifOpen}
                                                onClose={() => setNotifOpen(false)}
                                                notifications={notifications}
                                                onClearAll={onClearNotifications}
                                                onMarkAsRead={onMarkAsRead}
                                        />
                                </div>

                                <div style={{ position: 'relative' }} ref={menuRef}>
                                        <div className="avatar" style={{ cursor: 'pointer' }} onClick={() => setMenuOpen(!menuOpen)}>{getInitials(user.name)}</div>

                                        <div className={`fab-menu ${menuOpen ? 'open' : ''}`} style={{
                                                top: '45px',
                                                bottom: 'auto',
                                                right: 0,
                                                width: '160px',
                                                opacity: menuOpen ? 1 : 0,
                                                transform: menuOpen ? 'none' : 'translateY(-8px) scale(0.97)',
                                                pointerEvents: menuOpen ? 'auto' : 'none',
                                                zIndex: 100
                                        }}>
                                                <button onClick={() => { setActivePage('profile'); setMenuOpen(false); }}>
                                                        <UserIcon size={15} style={{ marginRight: '6px' }} />
                                                        Profile Settings
                                                </button>
                                                <div style={{ height: '1px', background: 'var(--border)', margin: '4px 0' }}></div>
                                                <button onClick={onLogout} style={{ color: 'var(--danger)' }}>
                                                        <LogOutIcon size={15} style={{ marginRight: '6px' }} />
                                                        Logout
                                                </button>
                                        </div>
                                </div>
                        </div>
                </div>
        );
}
