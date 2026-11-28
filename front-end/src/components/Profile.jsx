import React, { useState, useEffect } from 'react';
import { updateUserProfile } from '../api';

export default function Profile({ setConfirmModalOpen, showToast }) {
	const [user, setUser] = useState({ name: 'Guest', mail: '' });
	const [isEditModalOpen, setIsEditModalOpen] = useState(false);
	const [editForm, setEditForm] = useState({ name: '', mail: '' });
	const [editError, setEditError] = useState('');

	useEffect(() => {
		const storedUser = localStorage.getItem('kept_user');
		if (storedUser) {
			try {
				setUser(JSON.parse(storedUser));
			} catch (e) {
				console.error(e);
			}
		}
	}, []);

	const getInitials = (name) => {
		if (!name) return 'U';
		const parts = name.trim().split(' ');
		if (parts.length > 1) {
			return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
		}
		return name.substring(0, 2).toUpperCase();
	};

	const openEditModal = () => {
		setEditForm(user);
		setIsEditModalOpen(true);
	};

	const handleSaveDetails = async () => {
		setEditError('');
		const storedUser = JSON.parse(localStorage.getItem('kept_user')) || {};

		if (!editForm.name || !editForm.mail) {
			setEditError('Please fill in both name and email.');
			if (showToast) showToast('Please fill in both name and email.', 'error');
			return;
		}

		try {
			const { ok, data } = await updateUserProfile({ id: storedUser.id || 1, name: editForm.name, mail: editForm.mail });

			if (ok) {
				setUser(editForm);
				localStorage.setItem('kept_user', JSON.stringify({ ...storedUser, ...editForm }));
				setIsEditModalOpen(false);
				if (showToast) showToast('Profile details updated successfully!', 'success');
			} else {
				const errMsg = data?.error || 'Failed to update details. Please try again.';
				setEditError(errMsg);
				if (showToast) showToast(errMsg, 'error');
			}
		} catch (err) {
			console.error('Update error:', err);
			setUser(editForm);
			localStorage.setItem('kept_user', JSON.stringify({ ...storedUser, ...editForm }));
			setIsEditModalOpen(false);
			if (showToast) showToast('Profile details saved locally!', 'success');
		}
	};

	return (
		<div className="page active">
			<div className="section-head" style={{ marginTop: '6px' }}><div><h2 style={{ fontSize: '20px' }}>Your profile</h2><div className="sub">Manage your account and personal information.</div></div></div>
			<div className="card profile-head">
				<div className="avatar">{getInitials(user.name)}</div>
				<div>
					<div className="n">{user.name}</div>
					<div className="e">{user.mail}</div>
				</div>
				<div style={{ marginLeft: 'auto' }}>
					<button className="btn btn-ghost" onClick={openEditModal}>Edit details</button>
				</div>
			</div>

			<div className="profile-grid">
				<div className="card setting-card">
					<div style={{ fontWeight: 600, fontSize: '14.5px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
						<span>Security</span>
					</div>
					<div className="list-row"><span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>Password</span><button className="link-quiet" onClick={() => showToast && showToast('Password reset link sent to ' + user.mail, 'info')}>Change</button></div>
					<div className="list-row"><span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>Login history</span><button className="link-quiet" onClick={() => showToast && showToast('Showing recent sessions', 'info')}>View</button></div>
					<div className="list-row"><span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>Share profile</span><button className="link-quiet" onClick={() => showToast && showToast('Profile link copied!', 'success')}>Share</button></div>
				</div>
				<div className="card setting-card">
					<div style={{ fontWeight: 600, fontSize: '14.5px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
						<span>Connected accounts</span>
					</div>
					<div className="list-row"><span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>Google</span><span style={{ color: 'var(--accent)', fontSize: '12.5px' }}>Connected</span></div>
					<div className="list-row"><span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>GitHub</span><button className="link-quiet" onClick={() => showToast && showToast('GitHub connection initiated', 'info')}>Connect</button></div>
					<div className="list-row"><span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"/><path d="M10 2c1 .5 2 2 2 5"/></svg>Apple</span><button className="link-quiet" onClick={() => showToast && showToast('Apple connection initiated', 'info')}>Connect</button></div>
				</div>
			</div>

			<div className="card setting-card" style={{ marginTop: '16px' }}>
				<div style={{ fontWeight: 600, fontSize: '14.5px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/></svg>
					<span>Account</span>
				</div>
				<div className="list-row"><span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>Import your data</span><button className="link-quiet" onClick={() => showToast && showToast('Importing data...', 'info')}>Import</button></div>
				<div className="list-row"><span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>Export your data</span><button className="link-quiet" onClick={() => showToast && showToast('Exporting JSON backup...', 'info')}>Export</button></div>
				<div className="list-row"><span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>Sign out of all devices</span><button className="link-quiet" onClick={() => showToast && showToast('Signed out of all other devices', 'success')}>Sign out</button></div>
				<div className="list-row"><span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--danger)' }}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>Delete account</span><button className="btn btn-danger" onClick={() => setConfirmModalOpen(true)} style={{ padding: '5px 12px', fontSize: '12.5px' }}>Delete</button></div>
			</div>

			{/* Edit Details Modal */}
			<div className={`overlay ${isEditModalOpen ? 'open' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) setIsEditModalOpen(false); }}>
				<div className="modal">
					<h3>Edit Profile Details</h3>
					<p className="sub">Update your name and email address.</p>
					
					<div className="field">
						<label>Name</label>
						<input type="text" value={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value })} />
					</div>
					
					<div className="field">
						<label>Email address</label>
						<input type="email" value={editForm.mail} onChange={e => setEditForm({ ...editForm, mail: e.target.value })} />
					</div>
					
					{editError && <div className="auth-error" style={{ marginBottom: '10px' }}>{editError}</div>}
					<div className="modal-actions">
						<button className="btn btn-ghost" onClick={() => setIsEditModalOpen(false)}>Cancel</button>
						<button className="btn btn-primary" onClick={handleSaveDetails}>Save Changes</button>
					</div>
				</div>
			</div>
		</div>
	);
}
