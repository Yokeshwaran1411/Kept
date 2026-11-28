import React from 'react';
import SubCard from './SubCard';
import EmptySubscriptions from './EmptySubscriptions';

export default function Dashboard({ subscriptions, activePopoverSub, openPopover, closePopover, setActivePage, setAddModalOpen, onEdit, onDelete }) {
	if (!subscriptions || subscriptions.length === 0) {
		return (
			<div className="page active empty-page">
				<EmptySubscriptions setAddModalOpen={setAddModalOpen} />
			</div>
		);
	}

	const getGreeting = () => {
		const hour = new Date().getHours();
		if (hour < 12) return 'Good morning 👋';
		if (hour < 18) return 'Good afternoon 👋';
		return 'Good evening 👋';
	};

	const upcoming = [...subscriptions].sort((a, b) => (a.renewIn || 0) - (b.renewIn || 0)).slice(0, 4);
	const dateLabels = ['TODAY', 'SEP 05', 'SEP 12', 'OCT 01'];

	return (
		<div className="page active">
			<div className="greeting">
				<h1>{getGreeting()}</h1>
				<p>Here's what's happening with your subscriptions.</p>
			</div>
			<div className="stat-grid stagger">
				<div className="card stat-card">
					<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
						<div className="label">Monthly spending</div>
						<span style={{ color: 'var(--accent)', opacity: 0.85 }}>
							<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
						</span>
					</div>
					<div className="value mono">₹8,420</div>
					<div className="delta up">↑ 8.4% from last month</div>
				</div>
				<div className="card stat-card">
					<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
						<div className="label">Active subscriptions</div>
						<span style={{ color: 'var(--accent)', opacity: 0.85 }}>
							<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>
						</span>
					</div>
					<div className="value mono">{subscriptions.length || 12}</div>
					<div className="delta">2 added this month</div>
				</div>
				<div className="card stat-card">
					<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
						<div className="label">Coming up</div>
						<span style={{ color: 'var(--accent)', opacity: 0.85 }}>
							<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
						</span>
					</div>
					<div className="value mono">₹1,249</div>
					<div className="delta">Next 7 days</div>
				</div>
				<div className="card stat-card">
					<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
						<div className="label">Estimated yearly</div>
						<span style={{ color: 'var(--accent)', opacity: 0.85 }}>
							<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
						</span>
					</div>
					<div className="value mono">₹101,040</div>
					<div className="delta">Based on your current subscriptions</div>
				</div>
			</div>

			<div className="dash-grid">
				<div>
					<div className="section-head">
						<div><h2>Your subscriptions</h2><div className="sub">Tap a card for the details behind it.</div></div>
						<button className="link-quiet" onClick={() => setActivePage('subscriptions')}>View all →</button>
					</div>
					<div className="sub-grid">
				{subscriptions.slice(0, 4).map(s => <SubCard key={s.id} s={s} isActive={activePopoverSub?.id === s.id} openPopover={openPopover} closePopover={closePopover} onEdit={onEdit} onDelete={onDelete} />)}
					</div>

					<div className="section-head">
						<div><h2>You might want to know</h2></div>
					</div>
					<div className="insight-card card"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-7 7c0 2.5 1.5 4.5 3 5.5V17a2 2 0 0 0 4 0v-2.5c1.5-1 3-3 3-5.5a7 7 0 0 0-7-7z"/></svg><p>You spent ₹420 more on subscriptions this month than last month.</p></div>
					<div className="insight-card card"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-7 7c0 2.5 1.5 4.5 3 5.5V17a2 2 0 0 0 4 0v-2.5c1.5-1 3-3 3-5.5a7 7 0 0 0-7-7z"/></svg><p>Netflix is your most expensive subscription right now.</p></div>
					<div className="insight-card card"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-7 7c0 2.5 1.5 4.5 3 5.5V17a2 2 0 0 0 4 0v-2.5c1.5-1 3-3 3-5.5a7 7 0 0 0-7-7z"/></svg><p>You have 3 renewals coming up this week — nothing needs action yet.</p></div>
				</div>

				<div>
					<div className="section-head">
						<div><h2>Coming up</h2><div className="sub">Here's what will renew soon.</div></div>
					</div>
					<div className="card timeline-card">
						{upcoming.map((s, i) => {
							const price = Number(s.duration || s.price || 0);
							const renewIn = s.renewIn || 0;
							return (
								<div className="tl-item" key={i}>
									<div className="tl-dot"></div>
									<div style={{ flex: 1 }}>
										<div className="tl-date">{dateLabels[i] || ''}</div>
										<div className="tl-row"><span className="tl-name">{s.name}</span><span className="tl-price mono">₹{price}</span></div>
										<div className="tl-when">{renewIn === 0 ? 'Renewing today' : `In ${renewIn} days`}</div>
									</div>
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</div>
	);
}
