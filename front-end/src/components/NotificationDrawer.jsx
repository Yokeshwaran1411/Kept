import React from 'react';

export default function NotificationDrawer({
	isOpen,
	onClose,
	notifications,
	onClearAll,
	onMarkAsRead
}) {
	if (!isOpen) return null;

	const formatTime = (isoString) => {
		try {
			const d = new Date(isoString);
			return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
		} catch {
			return 'Just now';
		}
	};

	const getNotificationIcon = (title = '', type = 'info') => {
		const lowerTitle = title.toLowerCase();

		// Specific action icons
		if (lowerTitle.includes('added') || lowerTitle.includes('new subscription')) {
			return {
				bg: 'rgba(61, 220, 151, 0.15)',
				color: 'var(--accent)',
				borderColor: 'rgba(61, 220, 151, 0.3)',
				svg: (
					<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
						<line x1="12" y1="5" x2="12" y2="19" />
						<line x1="5" y1="12" x2="19" y2="12" />
					</svg>
				)
			};
		}

		if (lowerTitle.includes('deleted') || lowerTitle.includes('removed')) {
			return {
				bg: 'rgba(239, 68, 68, 0.15)',
				color: 'var(--danger)',
				borderColor: 'rgba(239, 68, 68, 0.3)',
				svg: (
					<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
						<path d="M3 6h18" />
						<path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
						<path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
						<line x1="10" y1="11" x2="10" y2="17" />
						<line x1="14" y1="11" x2="14" y2="17" />
					</svg>
				)
			};
		}

		if (lowerTitle.includes('updated') || lowerTitle.includes('edit')) {
			return {
				bg: 'rgba(59, 130, 246, 0.15)',
				color: '#60a5fa',
				borderColor: 'rgba(59, 130, 246, 0.3)',
				svg: (
					<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
						<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
						<path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
					</svg>
				)
			};
		}

		// Fallback types
		switch (type) {
			case 'success':
				return {
					bg: 'rgba(61, 220, 151, 0.15)',
					color: 'var(--accent)',
					borderColor: 'rgba(61, 220, 151, 0.3)',
					svg: (
						<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
							<polyline points="20 6 9 17 4 12" />
						</svg>
					)
				};
			case 'warning':
				return {
					bg: 'rgba(245, 158, 11, 0.15)',
					color: '#f59e0b',
					borderColor: 'rgba(245, 158, 11, 0.3)',
					svg: (
						<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
							<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
							<line x1="12" y1="9" x2="12" y2="13" />
							<line x1="12" y1="17" x2="12.01" y2="17" />
						</svg>
					)
				};
			case 'error':
				return {
					bg: 'rgba(239, 68, 68, 0.15)',
					color: 'var(--danger)',
					borderColor: 'rgba(239, 68, 68, 0.3)',
					svg: (
						<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
							<circle cx="12" cy="12" r="10" />
							<line x1="15" y1="9" x2="9" y2="15" />
							<line x1="9" y1="9" x2="15" y2="15" />
						</svg>
					)
				};
			default:
				return {
					bg: 'rgba(96, 165, 250, 0.15)',
					color: '#60a5fa',
					borderColor: 'rgba(96, 165, 250, 0.3)',
					svg: (
						<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
							<circle cx="12" cy="12" r="10" />
							<line x1="12" y1="16" x2="12" y2="12" />
							<line x1="12" y1="8" x2="12.01" y2="8" />
						</svg>
					)
				};
		}
	};

	return (
		<div className="notification-dropdown">
			<div className="notif-header">
				<div className="notif-title-row">
					<div className="notif-header-icon">
						<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
							<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
							<path d="M13.7 21a2 2 0 0 1-3.4 0" />
						</svg>
					</div>
					<span className="notif-heading">Activity & Alerts</span>
					<span className="notif-count-pill">{notifications.length}</span>
				</div>
				<div className="notif-actions-row">
					{notifications.length > 0 && (
						<button className="link-quiet notif-clear-btn" onClick={onClearAll} title="Clear all notifications">
							<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '4px' }}>
								<polyline points="3 6 5 6 21 6" />
								<path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
							</svg>
							Clear
						</button>
					)}
					<button className="icon-btn notif-close-btn" onClick={onClose} title="Close drawer">
						<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
							<line x1="18" y1="6" x2="6" y2="18" />
							<line x1="6" y1="6" x2="18" y2="18" />
						</svg>
					</button>
				</div>
			</div>

			<div className="notif-list">
				{notifications.length === 0 ? (
					<div className="notif-empty">
						<div className="notif-empty-icon-wrapper">
							<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
								<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
								<path d="M13.7 21a2 2 0 0 1-3.4 0" />
								<line x1="4" y1="4" x2="20" y2="20" stroke="var(--text-faint)" />
							</svg>
						</div>
						<h4>All caught up!</h4>
						<p>Real-time updates will automatically stream here when subscriptions are added, updated, or removed.</p>
					</div>
				) : (
					notifications.map((n) => {
						const iconData = getNotificationIcon(n.title, n.type);
						return (
							<div 
								key={n.id} 
								className={`notif-item ${n.read ? 'read' : 'unread'}`}
								onClick={() => onMarkAsRead && onMarkAsRead(n.id)}
							>
								<div 
									className="notif-item-badge" 
									style={{ 
										background: iconData.bg, 
										color: iconData.color,
										borderColor: iconData.borderColor
									}}
								>
									{iconData.svg}
								</div>
								<div className="notif-item-content">
									<div className="notif-item-top">
										<span className="notif-item-title">{n.title}</span>
										<span className="notif-item-time">{formatTime(n.timestamp)}</span>
									</div>
									<p className="notif-item-msg">{n.message}</p>
								</div>
							</div>
						);
					})
				)}
			</div>
		</div>
	);
}
