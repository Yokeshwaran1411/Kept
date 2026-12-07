import React from 'react';
import { BellIcon, CreditCardIcon, PlusIcon } from './icons/AnimatedIcons';

export default function Fab({ fabOpen, setFabOpen, setAddModalOpen, setActivePage }) {
	return (
		<div className={`fab-wrap ${fabOpen ? 'open' : ''}`}>
			<div className="fab-menu">
				<button onClick={() => { setAddModalOpen(true); setFabOpen(false); }}>＋ Add subscription</button>
				<button><BellIcon size={15} /> Create reminder</button>
				<button><CreditCardIcon size={15} /> Add payment method</button>
				<button onClick={() => { setActivePage('analytics'); setFabOpen(false); }}>📊 View spending</button>
			</div>
			<button className="fab" onClick={() => setFabOpen(!fabOpen)}>
				<PlusIcon size={22} strokeWidth={2.4} />
			</button>
		</div>
	);
}
