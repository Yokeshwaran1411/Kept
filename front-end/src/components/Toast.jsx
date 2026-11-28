import React from 'react';

const icons = {
        success: (
                <svg className="toast-icon toast-icon--success" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" stroke="var(--accent)" />
                        <polyline points="8 12 11 15 16 9" stroke="var(--accent)" />
                </svg>
        ),
        error: (
                <svg className="toast-icon toast-icon--error" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" stroke="var(--danger)" />
                        <line x1="15" y1="9" x2="9" y2="15" stroke="var(--danger)" />
                        <line x1="9" y1="9" x2="15" y2="15" stroke="var(--danger)" />
                </svg>
        ),
        info: (
                <svg className="toast-icon toast-icon--info" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" stroke="#60a5fa" />
                        <line x1="12" y1="8" x2="12" y2="12" stroke="#60a5fa" />
                        <line x1="12" y1="16" x2="12.01" y2="16" stroke="#60a5fa" />
                </svg>
        ),
        warning: (
                <svg className="toast-icon toast-icon--warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" stroke="#f59e0b" />
                        <line x1="12" y1="9" x2="12" y2="13" stroke="#f59e0b" />
                        <line x1="12" y1="17" x2="12.01" y2="17" stroke="#f59e0b" />
                </svg>
        ),
};

export default function Toast({ toastMsg, toastType = 'success', onClose }) {
        if (!toastMsg) return null;

        return (
                <div className={`toast toast--${toastType} show`}>
                        {icons[toastType] || icons.success}
                        <span className="toast-text">{toastMsg}</span>
                        {onClose && (
                                <button className="toast-close" onClick={onClose} aria-label="Close notification">
                                        ×
                                </button>
                        )}
                </div>
        );
}
