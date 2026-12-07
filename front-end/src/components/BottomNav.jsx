import React from 'react';
import {
	HomeIcon,
	LayersIcon,
	BarChartIcon,
	UserIcon,
	SettingsIcon,
} from './icons/AnimatedIcons';

export default function BottomNav({ activePage, setActivePage }) {
	const items = [
		{ id: 'dashboard', label: 'Home', icon: <HomeIcon size={18} /> },
		{ id: 'subscriptions', label: 'Subs', icon: <LayersIcon size={18} /> },
		{ id: 'analytics', label: 'Stats', icon: <BarChartIcon size={18} /> },
		{ id: 'profile', label: 'Profile', icon: <UserIcon size={18} /> },
		{ id: 'settings', label: 'More', icon: <SettingsIcon size={18} /> }
	];

	return (
		<div className="bottom-nav">
			{items.map(item => (
				<button key={item.id} className={activePage === item.id ? 'active' : ''} onClick={() => setActivePage(item.id)}>
					{item.icon}
					{item.label}
				</button>
			))}
		</div>
	);
}
