import React, { useState, useEffect } from 'react';
import { applyThemeColor } from './utils/themeColor';

import Auth from './components/Auth';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './components/Dashboard';
import SubscriptionList from './components/SubscriptionList';
import Analytics from './components/Analytics';
import Calendar from './components/Calendar';
import Settings from './components/Settings';
import Profile from './components/Profile';
import Fab from './components/Fab';
import AddModal from './components/AddModal';
import ConfirmModal from './components/ConfirmModal';
import Toast from './components/Toast';
import BottomNav from './components/BottomNav';
import { isSessionValid, clearSession, saveSession } from './utils/session';

export default function App() {
	// Initialize auth state by checking session validity on every load
	const [isAuthenticated, setIsAuthenticated] = useState(() => isSessionValid());
	const [userMail, setUserMail] = useState(() => {
		try {
			const u = localStorage.getItem('kept_user');
			return u ? JSON.parse(u)?.mail || 'user@example.com' : 'user@example.com';
		} catch {
			return 'user@example.com';
		}
	});

	const [activePage, setActivePage] = useState('dashboard');
	const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
	const [fabOpen, setFabOpen] = useState(false);
	const [addModalOpen, setAddModalOpen] = useState(false);
	const [confirmModalOpen, setConfirmModalOpen] = useState(false);
	const [toastMsg, setToastMsg] = useState(null);
	const [toastType, setToastType] = useState('success');
	const toastTimeoutRef = React.useRef(null);
	const [notifications, setNotifications] = useState(() => {
		try {
			const saved = localStorage.getItem('kept_notifications');
			return saved ? JSON.parse(saved) : [
				{
					id: 'welcome_1',
					title: 'Welcome to Kept',
					message: 'Your personal recurring subscription manager is ready.',
					type: 'info',
					timestamp: new Date().toISOString(),
					read: false
				}
			];
		} catch {
			return [];
		}
	});

	useEffect(() => {
		try {
			localStorage.setItem('kept_notifications', JSON.stringify(notifications));
		} catch (e) {
			console.error(e);
		}
	}, [notifications]);

	const pushNotification = (title, message, type = 'info') => {
		const newNotif = {
			id: 'notif_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
			title,
			message,
			type,
			timestamp: new Date().toISOString(),
			read: false
		};
		setNotifications(prev => [newNotif, ...prev]);
	};
	const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

	useEffect(() => {
		const savedColor = localStorage.getItem('kept_theme_color') || 'emerald';
		applyThemeColor(savedColor);
	}, []);

	// Subscriptions state
	const [subscriptions, setSubscriptions] = useState([]);
	const [loadingSubs, setLoadingSubs] = useState(true);

	const [activePopoverSub, setActivePopoverSub] = useState(null);
	const openPopover  = (sub) => setActivePopoverSub(sub);
	const closePopover = ()    => setActivePopoverSub(null);

	// Edit state
	const [editData, setEditData] = useState(null);

	// Delete confirm state
	const [deleteTarget, setDeleteTarget] = useState(null);
	const [deleteLoading, setDeleteLoading] = useState(false);

	useEffect(() => {
		document.documentElement.setAttribute('data-theme', theme);
		localStorage.setItem('theme', theme);
	}, [theme]);

	const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

	const showToast = (msg, type = 'success', notifTitle = null) => {
		if (toastTimeoutRef.current) {
			clearTimeout(toastTimeoutRef.current);
		}
		setToastType(type);
		setToastMsg(msg);
		toastTimeoutRef.current = setTimeout(() => {
			setToastMsg(null);
			toastTimeoutRef.current = null;
		}, 3500);

		// Automatically log significant actions to the notification panel
		if (notifTitle) {
			pushNotification(notifTitle, msg, type);
		}
	};

	const hideToast = () => {
		if (toastTimeoutRef.current) {
			clearTimeout(toastTimeoutRef.current);
			toastTimeoutRef.current = null;
		}
		setToastMsg(null);
	};

	// ── Real-Time WebSocket for Live Notifications ──
	useEffect(() => {
		let ws = null;
		let reconnectTimer = null;

		const connect = () => {
			try {
				const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
				const wsUrl = import.meta.env.VITE_WS_URL || `${wsProtocol}//${window.location.hostname}:3000`;
				ws = new WebSocket(wsUrl);

				ws.onmessage = (event) => {
					try {
						const notif = JSON.parse(event.data);
						if (notif.type === 'CONNECTED') return;

						// Add to notifications drawer
						setNotifications(prev => [
							{
								id: notif.id || Date.now(),
								title: notif.title || 'Notification',
								message: notif.message,
								type: notif.type || 'info',
								timestamp: notif.timestamp || new Date().toISOString(),
								read: false
							},
							...prev
						]);

						// Push live toast
						showToast(notif.message || notif.title, notif.type || 'success');

						// Refresh subscriptions if an action happened
						if (['New Subscription Added', 'Subscription Updated', 'Subscription Deleted'].includes(notif.title)) {
							fetchSubs();
						}
					} catch (e) {
						console.error('Error parsing WS message:', e);
					}
				};

				ws.onclose = () => {
					reconnectTimer = setTimeout(connect, 4000);
				};

				ws.onerror = () => {
					ws?.close();
				};
			} catch (e) {
				console.log('WS connection setup skipped:', e.message);
			}
		};

		connect();

		return () => {
			if (reconnectTimer) clearTimeout(reconnectTimer);
			if (ws) ws.close();
		};
	}, []);

	const onAddSubscription = (newSub) => {
		setSubscriptions(prev => [newSub, ...prev]);
		pushNotification('Subscription Added', `"${newSub.name}" was added to your subscriptions.`, 'success');
		showToast(`"${newSub.name}" added to subscriptions.`, 'success');
	};

	// ── Fetch subscriptions ──
	const fetchSubs = async () => {
		if (!isAuthenticated) return;
		try {
			const storedUser = localStorage.getItem('kept_user');
			if (storedUser) {
				const user = JSON.parse(storedUser);
				if (user.id) {
					const res = await fetch(`http://localhost:3000/api/subscriptions/${user.id}`);
					if (res.ok) {
						const data = await res.json();
						setSubscriptions(data.subscriptions || []);
					}
				}
			}
		} catch (e) {
			console.error('Error fetching subscriptions:', e);
		} finally {
			setLoadingSubs(false);
		}
	};

	useEffect(() => { fetchSubs(); }, [isAuthenticated]);

	// ── CRUD handlers ──
	const handleEdit = (sub) => {
		setEditData(sub);
		setAddModalOpen(true);
	};

	const handleEditDone = () => {
		setEditData(null);
		fetchSubs();
	};

	const handleDeleteRequest = (sub) => {
		setDeleteTarget(sub);
	};

	const handleDeleteConfirm = async () => {
		if (!deleteTarget) return;
		const targetName = deleteTarget.name;
		const targetId = deleteTarget.id;
		setDeleteLoading(true);
		try {
			const res = await fetch(`http://localhost:3000/api/subscriptions/${targetId}`, { method: 'DELETE' });
			if (res.ok) {
				showToast(`"${targetName}" deleted.`, 'warning');
				pushNotification('Subscription Removed', `"${targetName}" was permanently deleted.`, 'warning');
				fetchSubs();
			} else {
				// Local fallback deletion if offline/preview
				setSubscriptions(prev => prev.filter(s => s.id !== targetId));
				showToast(`"${targetName}" deleted.`, 'warning');
				pushNotification('Subscription Removed', `"${targetName}" was permanently deleted.`, 'warning');
			}
		} catch (e) {
			setSubscriptions(prev => prev.filter(s => s.id !== targetId));
			showToast(`"${targetName}" deleted.`, 'warning');
			pushNotification('Subscription Removed', `"${targetName}" was permanently deleted.`, 'warning');
		} finally {
			setDeleteLoading(false);
			setDeleteTarget(null);
		}
	};

	useEffect(() => {
		const handleKeyDown = (e) => {
			if (e.key === 'Escape') {
				setAddModalOpen(false);
				setConfirmModalOpen(false);
				setDeleteTarget(null);
				setFabOpen(false);
				setEditData(null);
				closePopover();
			}
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
				e.preventDefault();
				showToast('Search — press Esc to close', 'info');
			}
		};
		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, []);

	const handleLogin = (user) => {
		saveSession();
		setIsAuthenticated(true);
		if (user && user.mail) {
			setUserMail(user.mail);
		}
	};

	if (!isAuthenticated) {
		return <Auth onLogin={handleLogin} showToast={showToast} />;
	}

	const handleLogout = () => {
		clearSession();
		setIsAuthenticated(false);
		setActivePage('dashboard');
		showToast('Signed out successfully', 'info');
	};

	// Shared props for subscription cards
	const cardProps = { subscriptions, activePopoverSub, openPopover, closePopover, onEdit: handleEdit, onDelete: handleDeleteRequest };

	return (
		<div className="shell">
			<Sidebar
				sidebarCollapsed={sidebarCollapsed}
				setSidebarCollapsed={setSidebarCollapsed}
				activePage={activePage}
				setActivePage={setActivePage}
			/>
			<div className="main">
				<Topbar 
					theme={theme} 
					toggleTheme={toggleTheme} 
					setActivePage={setActivePage} 
					onLogout={handleLogout}
					notifications={notifications}
					onClearNotifications={() => setNotifications([])}
					onMarkAsRead={(id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))}
				/>

				{activePage === 'dashboard' && (
					<Dashboard
						{...cardProps}
						setActivePage={setActivePage}
						setAddModalOpen={setAddModalOpen}
					/>
				)}
				{activePage === 'subscriptions' && (
					<SubscriptionList
						subscriptions={subscriptions}
						setSubscriptions={setSubscriptions}
						activePopoverSub={activePopoverSub}
						openPopover={openPopover}
						closePopover={closePopover}
						setAddModalOpen={setAddModalOpen}
						showToast={showToast}
						userEmail={userMail}
						onAddSubscription={onAddSubscription}
						onEdit={handleEdit}
						onDelete={handleDeleteRequest}
					/>
				)}
				{activePage === 'analytics'     && <Analytics activePage={activePage} subscriptions={subscriptions} setAddModalOpen={setAddModalOpen} />}
				{activePage === 'calendar'      && <Calendar subscriptions={subscriptions} />}
				{activePage === 'settings'      && <Settings user={(() => { try { return JSON.parse(localStorage.getItem('kept_user')); } catch { return null; } })()} showToast={showToast} />}
				{activePage === 'profile'       && <Profile setConfirmModalOpen={setConfirmModalOpen} showToast={showToast} />}
			</div>

			<Fab
				fabOpen={fabOpen}
				setFabOpen={setFabOpen}
				setAddModalOpen={setAddModalOpen}
				setActivePage={setActivePage}
			/>

			{/* Add / Edit modal — shared */}
			<AddModal
				addModalOpen={addModalOpen}
				setAddModalOpen={setAddModalOpen}
				showToast={showToast}
				onAdd={fetchSubs}
				editData={editData}
				onEditDone={handleEditDone}
				onAddSubscription={onAddSubscription}
			/>

			{/* Delete confirm */}
			{deleteTarget && !deleteTarget._account && (
				<div className="overlay open" onClick={(e) => { if (e.target === e.currentTarget) setDeleteTarget(null); }}>
					<div className="modal confirm-modal">
						<h3>Delete "{deleteTarget.name}"?</h3>
						<p className="sub">This subscription will be permanently removed. This action cannot be undone.</p>
						<div className="modal-actions">
							<button className="btn btn-ghost" onClick={() => setDeleteTarget(null)} disabled={deleteLoading}>Cancel</button>
							<button className="btn btn-danger" onClick={handleDeleteConfirm} disabled={deleteLoading}
								style={{ background: 'var(--danger)', color: '#1a0605', borderColor: 'var(--danger)' }}>
								{deleteLoading ? 'Deleting…' : 'Yes, delete'}
							</button>
						</div>
					</div>
				</div>
			)}

			<ConfirmModal
				confirmModalOpen={confirmModalOpen}
				setConfirmModalOpen={setConfirmModalOpen}
				showToast={showToast}
			/>
			<Toast toastMsg={toastMsg} toastType={toastType} onClose={hideToast} />
			<BottomNav activePage={activePage} setActivePage={setActivePage} />
		</div>
	);
}
