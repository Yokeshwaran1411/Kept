import React, { useState } from 'react';

export default function EmptySubscriptions({ setAddModalOpen, onAddSubscription, userEmail, onRefetch, isFetching }) {
	const [activeCategory, setActiveCategory] = useState('All');

	const serviceCatalog = [
		{ name: 'Netflix', plan: 'Premium 4K', price: 649, category: 'Entertainment', color: '#E50914', icon: '🍿', badge: 'Popular' },
		{ name: 'Spotify', plan: 'Individual', price: 119, category: 'Music & Audio', color: '#1DB954', icon: '🎧', badge: 'Popular' },
		{ name: 'GitHub Copilot', plan: 'Individual', price: 850, category: 'Dev Tools', color: '#8957e5', icon: '⚡', badge: 'Dev' },
		{ name: 'ChatGPT Plus', plan: 'Pro', price: 1999, category: 'AI & Tools', color: '#10a37f', icon: '🤖', badge: 'AI' },
		{ name: 'YouTube Premium', plan: 'Family', price: 189, category: 'Entertainment', color: '#FF0000', icon: '🎬', badge: 'Ad-free' },
		{ name: 'iCloud+ Storage', plan: '200 GB', price: 219, category: 'Cloud', color: '#0070c9', icon: '☁️', badge: 'Cloud' },
		{ name: 'Amazon Prime', plan: 'Annual', price: 1499, category: 'Shopping & Media', color: '#FF9900', icon: '📦', badge: 'Annual' },
		{ name: 'Figma Pro', plan: 'Professional', price: 1250, category: 'Design', color: '#F24E1E', icon: '🎨', badge: 'Design' },
	];

	const categories = ['All', 'Entertainment', 'Music & Audio', 'Dev Tools', 'AI & Tools', 'Cloud', 'Design'];

	const filteredServices = activeCategory === 'All' 
		? serviceCatalog 
		: serviceCatalog.filter(s => s.category === activeCategory);

	const handleAddPreset = (service) => {
		const newSub = {
			id: Date.now(),
			name: service.name,
			plan: service.plan,
			price: service.price,
			amount: service.price,
			type: service.category,
			category: service.category,
			renewIn: 30,
			renewal_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
			status: 'Active',
			method: 'Default Card',
			method_details: '•••• 4242',
			started: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
		};
		onAddSubscription(newSub);
	};

	return (
		<div className="empty-sub-panoramic">
			{/* Top Hero Banner */}
			<div className="panoramic-hero">
				<div className="panoramic-hero-ambient"></div>
				<div className="panoramic-hero-grid"></div>

				<div className="panoramic-hero-left">
					<div className="panoramic-pill">
						<span className="panoramic-pill-dot"></span>
						Subscription Hub Ready
					</div>
					<h1 className="panoramic-title">
						Zero Active Subscriptions Tracked Yet
					</h1>
					<p className="panoramic-subtitle">
						Keep all your recurring charges, renewal deadlines, and monthly burn rate in one central dashboard. Start fresh by creating a custom record or pick commonly used services below.
					</p>

					<div className="panoramic-cta-group">
						<button 
							className="btn btn-primary btn-panoramic-primary" 
							onClick={() => setAddModalOpen(true)}
						>
							<span className="action-circle-icon">
								<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
									<line x1="12" y1="5" x2="12" y2="19" />
									<line x1="5" y1="12" x2="19" y2="12" />
								</svg>
							</span>
							<span>Add Custom Subscription</span>
						</button>

						<button 
							className={`btn btn-ghost btn-panoramic-refresh ${isFetching ? 'spinning' : ''}`}
							onClick={onRefetch}
							disabled={isFetching}
							title="Refresh status"
						>
							<span className="action-circle-icon ghost-icon">
								<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
									<path d="M21.5 2v6h-6M2.5 22v-6h6" />
									<path d="M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2" />
								</svg>
							</span>
							<span>{isFetching ? 'Refreshing...' : 'Refresh'}</span>
						</button>
					</div>
				</div>

				<div className="panoramic-hero-right">
					<div className="metrics-preview-card">
						<div className="metrics-preview-header">
							<div>
								<span className="metrics-label">Estimated Monthly Burn</span>
								<div className="metrics-burn">₹0<span className="per-month">/mo</span></div>
							</div>
							<div className="metrics-badge">0 Subscriptions</div>
						</div>

						<div className="metrics-preview-bars">
							<div className="metrics-bar-item">
								<div className="bar-labels"><span>Entertainment</span><span>₹0</span></div>
								<div className="bar-track"><div className="bar-fill" style={{ width: '0%' }}></div></div>
							</div>
							<div className="metrics-bar-item">
								<div className="bar-labels"><span>Productivity & Cloud</span><span>₹0</span></div>
								<div className="bar-track"><div className="bar-fill" style={{ width: '0%' }}></div></div>
							</div>
							<div className="metrics-bar-item">
								<div className="bar-labels"><span>Dev & AI Tools</span><span>₹0</span></div>
								<div className="bar-track"><div className="bar-fill" style={{ width: '0%' }}></div></div>
							</div>
						</div>

						<div className="metrics-preview-footer">
							<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
								<circle cx="12" cy="12" r="10" />
								<line x1="12" y1="16" x2="12" y2="12" />
								<line x1="12" y1="8" x2="12.01" y2="8" />
							</svg>
							<span>Metrics and analytics will automatically illuminate once you add items.</span>
						</div>
					</div>
				</div>
			</div>

			{/* Panoramic Services Section */}
			<div className="panoramic-services-header">
				<div>
					<h3 className="section-title">Quick Start with Common Services</h3>
					<p className="section-desc">Click any service to instantly link it to your active dashboard.</p>
				</div>
				<div className="category-filter-chips">
					{categories.map(cat => (
						<button 
							key={cat} 
							className={`cat-chip-btn ${activeCategory === cat ? 'active' : ''}`}
							onClick={() => setActiveCategory(cat)}
						>
							{cat}
						</button>
					))}
				</div>
			</div>

			{/* Full Width Grid of Presets */}
			<div className="panoramic-services-grid">
				{filteredServices.map(service => (
					<div 
						key={service.name} 
						className="panoramic-service-card"
						onClick={() => handleAddPreset(service)}
						role="button"
						tabIndex={0}
					>
						<div className="card-top-row">
							<div className="service-avatar" style={{ background: `${service.color}15`, borderColor: `${service.color}35` }}>
								<span className="service-emoji">{service.icon}</span>
							</div>
							<span className="service-tag">{service.badge}</span>
						</div>

						<div className="service-meta">
							<h4 className="service-name">{service.name}</h4>
							<span className="service-plan">{service.plan}</span>
						</div>

						<div className="service-card-bottom">
							<div className="service-cost">
								<span className="amount">₹{service.price}</span>
								<span className="frequency">/mo</span>
							</div>
							<button className="btn-add-quick rounded-action-btn" title={`Add ${service.name} to subscriptions`}>
								<span className="action-circle-icon mini">
									<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
										<line x1="12" y1="5" x2="12" y2="19" />
										<line x1="5" y1="12" x2="19" y2="12" />
									</svg>
								</span>
								<span>Add</span>
							</button>
						</div>
					</div>
				))}
			</div>

			{/* Feature Highlights Bar */}
			<div className="panoramic-highlights-strip">
				<div className="highlight-column">
					<div className="highlight-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
					<div className="highlight-info">
						<h4>Automated Renewal Reminders</h4>
						<p>Track renewal dates automatically before you get hit with surprise recurring charges.</p>
					</div>
				</div>
				<div className="highlight-column">
					<div className="highlight-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg></div>
					<div className="highlight-info">
						<h4>Payment Method Tracking</h4>
						<p>Keep track of which credit card, debit card, or UPI wallet is tied to each subscription.</p>
					</div>
				</div>
				<div className="highlight-column">
					<div className="highlight-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 7 13.5 15.5l-4-4L2 17"/><path d="M16 7h6v6"/></svg></div>
					<div className="highlight-info">
						<h4>Burn Rate & Category Insights</h4>
						<p>Visualize spending across Entertainment, Work, and Cloud storage with live analytics.</p>
					</div>
				</div>
			</div>
		</div>
	);
}
