import React, { useState, useEffect } from 'react';
import SubCard from './SubCard';
import EmptySubscriptions from './EmptySubscriptions';
import Categories from '../configs/categoryConfig';
import { getSubscriptions } from '../api';
import { PlusIcon, SearchIcon, RefreshCwIcon } from './icons/AnimatedIcons';

export default function SubscriptionList({ 
	subscriptions, 
	setSubscriptions, 
	activePopoverSub,
	openPopover,
	closePopover,
	setAddModalOpen, 
	showToast,
	userEmail,
	onAddSubscription,
	onEdit,
	onDelete
}) {
	const [isFetching, setIsFetching] = useState(false);
	const [searchQuery, setSearchQuery] = useState('');
	const [selectedCategory, setSelectedCategory] = useState('All');

	// GET Call to fetch subscriptions of user by email
	const fetchSubscriptions = async (isManual = false) => {
		setIsFetching(true);
		try {
			const emailToUse = userEmail || JSON.parse(localStorage.getItem('kept_user'))?.mail || 'user@example.com';
			const { ok, status, data } = await getSubscriptions(emailToUse);

			if (ok && data) {
				if (Array.isArray(data)) {
					setSubscriptions(data);
				} else if (data.subscriptions && Array.isArray(data.subscriptions)) {
					setSubscriptions(data.subscriptions);
				}
				if (isManual) {
					showToast('Subscriptions refreshed', 'success');
				}
			} else {
				if (isManual) {
					showToast('Failed to fetch subscriptions', 'error');
				}
			}
		} catch (err) {
			console.log('Fetch subscriptions error:', err.message);
			if (isManual) {
				showToast('Unable to connect to server', 'error');
			}
		} finally {
			setIsFetching(false);
		}
	};

	useEffect(() => {
		fetchSubscriptions(false);
	}, [userEmail]);

	// Filter subscriptions based on search query and category
	const filteredSubscriptions = subscriptions.filter(s => {
		const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
		                      (s.category && s.category.toLowerCase().includes(searchQuery.toLowerCase()));
		const matchesCategory = selectedCategory === 'All' || s.category === selectedCategory || s.type === selectedCategory;
		return matchesSearch && matchesCategory;
	});

	const categories = ['All', ...Categories.Name];

	// Toggle helper for easy testing of empty state vs active state
	const handleClearAll = () => {
		setSubscriptions([]);
		showToast('Cleared subscriptions — viewing Empty State page', 'info');
	};

	return (
		<div className="page active">
			{/* Page Header */}
			<div className="section-head" style={{ marginTop: '6px' }}>
				<div>
					<h2 style={{ fontSize: '20px' }}>Your subscriptions</h2>
					<div className="sub">Everything you're paying for, in one place.</div>
				</div>
				<div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
					{subscriptions.length > 0 && (
						<button 
							className="btn btn-ghost" 
							style={{ fontSize: '12px', padding: '6px 12px' }}
							onClick={handleClearAll}
							title="View empty state UI page"
						>
							Simulate 0 Subscriptions
						</button>
					)}
					<button className="btn btn-primary btn-round-action" onClick={() => setAddModalOpen(true)}>
						<span className="action-circle-icon">
							<PlusIcon size={14} strokeWidth={2.8} />
						</span>
						<span>Add subscription</span>
					</button>
				</div>
			</div>

			{/* Render Empty State if no subscriptions are found */}
			{subscriptions.length === 0 ? (
				<EmptySubscriptions 
					setAddModalOpen={setAddModalOpen} 
					onAddSubscription={onAddSubscription}
					userEmail={userEmail}
					onRefetch={() => fetchSubscriptions(true)}
					isFetching={isFetching}
				/>
			) : (
				<>
					{/* Controls: Search, Filter & Re-fetch */}
					<div className="sub-controls-bar">
						<div className="sub-search-input">
							<SearchIcon size={15} />
							<input 
								type="text" 
								placeholder="Search subscriptions by name or category..." 
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
							/>
							{searchQuery && (
								<button className="clear-search" onClick={() => setSearchQuery('')}>×</button>
							)}
						</div>

						<div className="category-pills">
							{categories.map(cat => (
								<button 
									key={cat}
									className={`cat-pill ${selectedCategory === cat ? 'active' : ''}`}
									onClick={() => setSelectedCategory(cat)}
								>
									{cat}
								</button>
							))}
						</div>

						<button 
							className={`btn btn-ghost btn-xs refetch-btn flex justify-center gap-4 ${isFetching ? 'spinning' : ''}`}
							onClick={() => fetchSubscriptions(true)}
							title="Refresh subscriptions"
						>
							<RefreshCwIcon size={14} />
							{isFetching ? 'Refreshing...' : 'Refresh'}
						</button>
					</div>

					{
						
					}

					{/* Subscription Cards Grid */}
					{filteredSubscriptions.length === 0 ? (
						<div className="no-search-results">
							<p>No subscriptions match "{searchQuery}".</p>
							<button className="btn btn-ghost" onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}>Clear filters</button>
						</div>
					) : (
						<div className="sub-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}>
							{filteredSubscriptions.map(s => (
								<SubCard
									key={s.id} s={s}
									isActive={activePopoverSub?.id === s.id}
									openPopover={openPopover}
									closePopover={closePopover}
									onEdit={onEdit}
									onDelete={onDelete}
								/>
							))}
						</div>
					)}
				</>
			)}
		</div>
	);
}

