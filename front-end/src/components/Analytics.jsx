import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import EmptySubscriptions from './EmptySubscriptions';
import { CreditCardIcon, TrendingUpIcon, LineChartIcon } from './icons/AnimatedIcons';

const COLORS = ['var(--accent)', 'var(--accent-dim)', 'var(--accent-deep)', '#e5a95f', '#4da3ff', '#e5695f'];

const getMonthlyAmount = (s) => {
	const raw = Number(s.price ?? s.amount ?? 0);
	const cycle = (s.duration || 'Monthly').toLowerCase();
	if (cycle === 'yearly' || cycle === 'annual') return raw / 12;
	if (cycle === 'quarterly') return raw / 3;
	if (cycle === 'weekly') return raw * 4.33;
	return raw;
};

export default function Analytics({ activePage, subscriptions, setAddModalOpen }) {
	const { total, categories, highestCategory, avgSubscription, trendData } = useMemo(() => {
		const list = subscriptions || [];
		let t = 0;
		const cats = {};
		list.forEach(s => {
			const price = Math.round(getMonthlyAmount(s));
			const category = s.type || s.category || 'General';
			t += price;
			if (!cats[category]) cats[category] = { amount: 0, items: [] };
			cats[category].amount += price;
			cats[category].items.push(s);
		});

		const sortedCats = Object.entries(cats).map(([name, data]) => ({
			name,
			value: data.amount,
			amount: data.amount,
			items: data.items,
			percent: Math.round((data.amount / (t || 1)) * 100)
		})).sort((a, b) => b.amount - a.amount);

		const highest = sortedCats[0] ? sortedCats[0].name : 'N/A';
		const avg = list.length ? Math.round(t / list.length) : 0;

		const now = new Date();
		const months = [];
		for (let i = 5; i >= 0; i--) {
			const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
			const monthEnd = new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59);
			const label = d.toLocaleDateString('en-US', { month: 'short' });
			const spend = list.reduce((sum, s) => {
				const startRaw = s.started || s.created_at || s.renewal_date;
				const startDate = startRaw ? new Date(startRaw) : null;
				const isActiveInMonth = !startDate || isNaN(startDate.getTime()) || startDate <= monthEnd;
				return isActiveInMonth ? sum + Math.round(getMonthlyAmount(s)) : sum;
			}, 0);
			months.push({ month: label, spend });
		}

		return { total: t, categories: sortedCats, highestCategory: highest, avgSubscription: avg, trendData: months };
	}, [subscriptions]);

	if (!subscriptions || subscriptions.length === 0) {
		return (
			<div className="page active empty-page">
				<EmptySubscriptions setAddModalOpen={setAddModalOpen} />
			</div>
		);
	}

	if (activePage !== 'analytics') return null;

	return (
		<div className="page active">
			<div className="section-head" style={{ marginTop: '6px' }}>
				<div><h2 style={{ fontSize: '20px' }}>Analytics Dashboard</h2><div className="sub">Visualizing your spending patterns.</div></div>
			</div>

			{/* Mini Stat Widgets */}
			<div className="sub-grid" style={{ gridTemplateColumns: '1fr 1fr 1fr', marginBottom: '22px' }}>
				<div className="card" style={{ padding: '16px' }}>
					<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
						<div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Total Monthly</div>
						<span style={{ color: 'var(--accent)' }}>
							<CreditCardIcon size={18} />
						</span>
					</div>
					<div className="mono" style={{ fontSize: '24px', fontWeight: 600 }}>₹{total.toLocaleString()}</div>
				</div>
				<div className="card" style={{ padding: '16px' }}>
					<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
						<div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Top Category</div>
						<span style={{ color: 'var(--accent)' }}>
							<TrendingUpIcon size={18} />
						</span>
					</div>
					<div style={{ fontSize: '20px', fontWeight: 600 }}>{highestCategory}</div>
				</div>
				<div className="card" style={{ padding: '16px' }}>
					<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
						<div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Avg. Subscription</div>
						<span style={{ color: 'var(--accent)' }}>
							<LineChartIcon size={18} />
						</span>
					</div>
					<div className="mono" style={{ fontSize: '24px', fontWeight: 600 }}>₹{avgSubscription.toLocaleString()}</div>
				</div>
			</div>

			<div className="dash-grid" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: '22px' }}>
				{/* Doughnut Chart */}
				<div className="card" style={{ padding: '18px 22px', height: '320px', display: 'flex', flexDirection: 'column' }}>
					<h3 style={{ margin: '0 0 16px 0', fontSize: '15px' }}>Category Distribution</h3>
					<div style={{ flex: 1, minHeight: 0 }}>
						<ResponsiveContainer width="100%" height="100%">
							<PieChart>
								<Pie
									data={categories}
									innerRadius={60}
									outerRadius={100}
									paddingAngle={5}
									dataKey="value"
									stroke="none"
								>
									{categories.map((entry, index) => (
										<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
									))}
								</Pie>
								<Tooltip
									formatter={(value) => `₹${value.toLocaleString()}`}
									contentStyle={{ backgroundColor: 'var(--surface-2)', borderColor: 'var(--border)', borderRadius: '8px', color: 'var(--text)' }}
									itemStyle={{ color: 'var(--accent)' }}
								/>
							</PieChart>
						</ResponsiveContainer>
					</div>
				</div>

				{/* 6-Month Trend Bar Chart */}
				<div className="card" style={{ padding: '18px 22px', height: '320px', display: 'flex', flexDirection: 'column' }}>
					<h3 style={{ margin: '0 0 16px 0', fontSize: '15px' }}>6-Month Trend</h3>
					<div style={{ flex: 1, minHeight: 0, marginLeft: '-15px' }}>
						<ResponsiveContainer width="100%" height="100%">
							<BarChart data={trendData}>
								<CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
								<XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
								<YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={val => `₹${val}`} />
								<Tooltip
									cursor={{ fill: 'var(--surface-3)' }}
									contentStyle={{ backgroundColor: 'var(--surface-2)', borderColor: 'var(--border)', borderRadius: '8px', color: 'var(--text)' }}
									itemStyle={{ color: 'var(--accent)' }}
								/>
								<Bar dataKey="spend" fill="var(--accent)" radius={[4, 4, 0, 0]} />
							</BarChart>
						</ResponsiveContainer>
					</div>
				</div>
			</div>

			<div className="section-head">
				<div><h2 style={{ fontSize: '18px' }}>Detailed Breakdown</h2></div>
			</div>
			<div className="dash-grid" style={{ gridTemplateColumns: '1fr', gap: '16px' }}>
				{categories.map((c, idx) => (
					<div key={c.name} className="card" style={{ padding: '16px', borderLeft: `4px solid ${COLORS[idx % COLORS.length]}` }}>
						<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
							<h3 style={{ margin: 0, fontSize: '15px' }}>{c.name}</h3>
							<div className="mono" style={{ fontSize: '15px', fontWeight: 600 }}>₹{c.amount.toLocaleString()}</div>
						</div>
						<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '12px' }}>
							{c.items.map(item => (
								<div key={item.id} style={{ padding: '10px 12px', background: 'var(--surface-2)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
									<div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
										<span style={{ fontWeight: 600, fontSize: '14px' }}>{item.name}</span>
										<span className="mono" style={{ fontSize: '14px' }}>₹{item.price}</span>
									</div>
									<div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.plan} plan • Renews in {item.renewIn} days</div>
								</div>
							))}
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
