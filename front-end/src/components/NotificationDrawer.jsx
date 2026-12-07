import React from 'react';
import {
	PlusIcon,
	TrashIcon,
	EditIcon,
	CheckIcon,
	AlertTriangleIcon,
	XCircleIcon,
	InfoIcon,
	BellIcon,
	XIcon,
} from './icons/AnimatedIcons';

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
				svg: <PlusIcon size={15} strokeWidth={2.5} />
			};
		}

		if (lowerTitle.includes('deleted') || lowerTitle.includes('removed')) {
			return {
				bg: 'rgba(239, 68, 68, 0.15)',
				color: 'var(--danger)',
				borderColor: 'rgba(239, 68, 68, 0.3)',
				svg: <TrashIcon size={15} strokeWidth={2.2} />
			};
		}

		if (lowerTitle.includes('updated') || lowerTitle.includes('edit')) {
			return {
				bg: 'rgba(59, 130, 246, 0.15)',
				color: '#60a5fa',
				borderColor: 'rgba(59, 130, 246, 0.3)',
				svg: <EditIcon size={15} strokeWidth={2.2} />
			};
		}

		// Fallback types
		switch (type) {
			case 'success':
				return {
					bg: 'rgba(61, 220, 151, 0.15)',
					color: 'var(--accent)',
					borderColor: 'rgba(61, 220, 151, 0.3)',
					svg: <CheckIcon size={15} strokeWidth={2.5} />
				};
			case 'warning':
				return {
					bg: 'rgba(245, 158, 11, 0.15)',
					color: '#f59e0b',
					borderColor: 'rgba(245, 158, 11, 0.3)',
					svg: <AlertTriangleIcon size={15} strokeWidth={2.2} />
				};
			case 'error':
				return {
					bg: 'rgba(239, 68, 68, 0.15)',
					color: 'var(--danger)',
					borderColor: 'rgba(239, 68, 68, 0.3)',
					svg: <XCircleIcon size={15} strokeWidth={2.2} />
				};
			default:
				return {
					bg: 'rgba(96, 165, 250, 0.15)',
					color: '#60a5fa',
					borderColor: 'rgba(96, 165, 250, 0.3)',
					svg: <InfoIcon size={15} strokeWidth={2.2} />
				};
		}
	};

	return (
		<div className="notification-dropdown">
			<div className="notif-header">
				<div className="notif-title-row">
					<div className="notif-header-icon">
						<BellIcon size={15} strokeWidth={2.2} />
					</div>
					<span className="notif-heading">Activity & Alerts</span>
					<span className="notif-count-pill">{notifications.length}</span>
				</div>
				<div className="notif-actions-row">
					{notifications.length > 0 && (
						<button className="link-quiet notif-clear-btn" onClick={onClearAll} title="Clear all notifications">
							<TrashIcon size={13} style={{ marginRight: '4px' }} />
							Clear
						</button>
					)}
					<button className="icon-btn notif-close-btn" onClick={onClose} title="Close drawer">
						<XIcon size={13} strokeWidth={2.4} />
					</button>
				</div>
			</div>

			<div className="notif-list">
				{notifications.length === 0 ? (
					<div className="notif-empty">
						<div className="notif-empty-icon-wrapper">
							<BellIcon size={28} strokeWidth={1.8} />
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
