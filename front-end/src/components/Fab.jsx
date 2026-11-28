import React from 'react';

export default function Fab({ fabOpen, setFabOpen, setAddModalOpen, setActivePage }) {
	return (
		<div className={`fab-wrap ${fabOpen ? 'open' : ''}`}>
			<div className="fab-menu">
				<button onClick={() => { setAddModalOpen(true); setFabOpen(false); }}>＋ Add subscription</button>
				<button><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13 21v-2a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v2"/></svg> Create reminder</button>
				<button><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><line x1="2" y1="12" x2="22" y2="12"/></svg> Add payment method</button>
				<button onClick={() => { setActivePage('analytics'); setFabOpen(false); }}>📊 View spending</button>
			</div>
			<button className="fab" onClick={() => setFabOpen(!fabOpen)}>
				<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
			</button>
		</div>
	);
}
