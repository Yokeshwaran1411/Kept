import React from 'react';
import {
        CheckCircleIcon,
        XCircleIcon,
        InfoIcon,
        AlertTriangleIcon,
} from './icons/AnimatedIcons';

const icons = {
        success: <CheckCircleIcon className="toast-icon toast-icon--success" strokeWidth={2.4} style={{ color: 'var(--accent)' }} />,
        error: <XCircleIcon className="toast-icon toast-icon--error" strokeWidth={2.4} style={{ color: 'var(--danger)' }} />,
        info: <InfoIcon className="toast-icon toast-icon--info" strokeWidth={2.4} style={{ color: '#60a5fa' }} />,
        warning: <AlertTriangleIcon className="toast-icon toast-icon--warning" strokeWidth={2.4} style={{ color: '#f59e0b' }} />,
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
