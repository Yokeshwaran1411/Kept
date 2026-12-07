import React, { useState, useEffect } from 'react';
import { getUserConfig, updateUserConfig } from '../api/user';
import { THEME_COLORS, applyThemeColor } from '../utils/themeColor';

const DEFAULT_CONFIG = {
    SMOS: true,
    SYE: true,
    SUE: true,
    themeColor: 'emerald'
};

const Toggle = ({ defaultOn, checked, onChange }) => {
    const [on, setOn] = useState(checked !== undefined ? checked : defaultOn);

    useEffect(() => {
        if (checked !== undefined) {
            setOn(checked);
        }
    }, [checked]);

    const handleClick = () => {
        const next = !on;
        setOn(next);
        if (onChange) {
            onChange(next);
        }
    };

    return (
        <div className={`toggle ${on ? 'on' : ''}`} onClick={handleClick} style={{ cursor: 'pointer' }}>
            <div className="knob"></div>
        </div>
    );
};

export default function Settings({ user, showToast }) {
    const [activeTab, setActiveTab] = useState('Dashboard');
    const tabs = [
        {
            name: 'General',
            icon: (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
            )
        },
        {
            name: 'Dashboard',
            icon: (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="7" height="9" x="3" y="3" rx="1" />
                    <rect width="7" height="5" x="14" y="3" rx="1" />
                    <rect width="7" height="9" x="14" y="12" rx="1" />
                    <rect width="7" height="5" x="3" y="16" rx="1" />
                </svg>
            )
        },
        {
            name: 'Notifications',
            icon: (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.7 21a2 2 0 0 1-3.4 0" />
                </svg>
            )
        },
        {
            name: 'Appearance',
            icon: (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
                    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
                    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
                    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
                </svg>
            )
        },
        {
            name: 'Currency & Region',
            icon: (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" x2="22" y1="12" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
            )
        },
        {
            name: 'Integrations',
            icon: (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22v-5" />
                    <path d="M9 8V2" />
                    <path d="M15 8V2" />
                    <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
                </svg>
            )
        },
        {
            name: 'Security',
            icon: (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
            )
        },
        {
            name: 'Data & Privacy',
            icon: (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                </svg>
            )
        }
    ];
    const [config, setConfig] = useState(DEFAULT_CONFIG);

    useEffect(() => {
        if (!user?.id) return;
        let cancelled = false;
        getUserConfig(user.id).then((res) => {
            if (!cancelled && res.ok && res.data?.config) {
                const merged = { ...DEFAULT_CONFIG, ...res.data.config };
                setConfig(merged);
                if (merged.themeColor) {
                    applyThemeColor(merged.themeColor);
                }
            }
        });
        return () => { cancelled = true; };
    }, [user?.id]);

    const handleConfigChange = async (key, value) => {
        const prevConfig = config;
        const nextConfig = { ...config, [key]: value };
        setConfig(nextConfig);

        if (!user?.id) return;
        const res = await updateUserConfig(user.id, nextConfig);
        if (!res.ok) {
            setConfig(prevConfig);
            if (showToast) {
                showToast('Failed to save setting', 'error');
            }
        }
    };

    return (
        <div className="page active">
            <div className="section-head" style={{ marginTop: '6px' }}><div><h2 style={{ fontSize: '20px' }}>Settings</h2><div className="sub">Customize how Kept works for you.</div></div></div>
            <div className="settings-wrap">
                <div className="settings-nav">
                    {tabs.map(tab => (
                        <button
                            key={tab.name}
                            className={activeTab === tab.name ? 'active' : ''}
                            onClick={() => setActiveTab(tab.name)}
                            style={{ display: 'flex', alignItems: 'center', gap: '9px' }}
                        >
                            <span style={{ display: 'inline-flex', opacity: 0.85 }}>{tab.icon}</span>
                            <span>{tab.name}</span>
                        </button>
                    ))}
                </div>
                <div>
                    {activeTab === 'General' && (
                        <div className="card setting-card">
                            <div style={{ fontWeight: 600, fontSize: '14.5px', marginBottom: '8px' }}>General Settings</div>
                            <div className="setting-row"><div><div className="t">Auto-sync across devices</div><div className="d">Keep your data synced securely.</div></div><Toggle defaultOn={true} /></div>
                            <div className="setting-row"><div><div className="t">Offline mode</div><div className="d">Allow reading data without internet.</div></div><Toggle defaultOn={false} /></div>
                        </div>
                    )}

                    {activeTab === 'Dashboard' && (
                        <div className="card setting-card">
                            <div style={{ fontWeight: 600, fontSize: '14.5px', marginBottom: '2px' }}>Dashboard</div>
                            <div style={{ fontSize: '12.5px', color: 'var(--text-faint)', marginBottom: '6px' }}>Customize your dashboard layout</div>
                            <div className="setting-row"><div><div className="t">Show monthly spending</div></div><Toggle checked={config.SMOS} onChange={(val) => handleConfigChange('SMOS', val)} /></div>
                            <div className="setting-row"><div><div className="t">Show yearly estimate</div></div><Toggle checked={config.SYE} onChange={(val) => handleConfigChange('SYE', val)} /></div>
                            <div className="setting-row"><div><div className="t">Show upcoming renewals</div></div><Toggle checked={config.SUE} onChange={(val) => handleConfigChange('SUE', val)} /></div>
                        </div>
                    )}

                    {activeTab === 'Notifications' && (
                        <div className="card setting-card">
                            <div style={{ fontWeight: 600, fontSize: '14.5px', marginBottom: '8px' }}>Alerts & Emails</div>
                            <div className="setting-row"><div><div className="t">Renewal reminders</div><div className="d">We'll remind you before a subscription renews.</div></div><Toggle defaultOn={true} /></div>
                            <div className="setting-row"><div><div className="t">Weekly spending summary</div><div className="d">A short email every Monday with what changed.</div></div><Toggle defaultOn={false} /></div>
                            <div className="setting-row"><div><div className="t">Price increase alerts</div><div className="d">We'll flag it if a subscription gets more expensive.</div></div><Toggle defaultOn={true} /></div>
                        </div>
                    )}

                    {activeTab === 'Appearance' && (
                        <div className="card setting-card">
                            <div style={{ fontWeight: 600, fontSize: '14.5px', marginBottom: '8px' }}>Appearance</div>
                            <div className="setting-row" style={{ alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                                <div>
                                    <div className="t">Theme accent color</div>
                                    <div className="d">Choose your preferred accent color.</div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                                    {THEME_COLORS.map((c) => {
                                        const isSelected = (config.themeColor || 'emerald') === c.id;
                                        return (
                                            <button
                                                key={c.id}
                                                type="button"
                                                title={c.name}
                                                onClick={() => {
                                                    applyThemeColor(c.id);
                                                    handleConfigChange('themeColor', c.id);
                                                }}
                                                style={{
                                                    width: '26px',
                                                    height: '26px',
                                                    borderRadius: '50%',
                                                    background: c.accent,
                                                    border: isSelected ? '2px solid #fff' : '2px solid transparent',
                                                    boxShadow: isSelected ? `0 0 0 2px ${c.accent}` : 'none',
                                                    cursor: 'pointer',
                                                    transition: 'transform 0.15s ease'
                                                }}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                            <div className="setting-row"><div><div className="t">Compact density</div><div className="d">Display more subscriptions per screen.</div></div><Toggle defaultOn={false} /></div>
                            <div className="setting-row"><div><div className="t">High contrast borders</div><div className="d">Increase card outline visibility.</div></div><Toggle defaultOn={true} /></div>
                        </div>
                    )}

                    {activeTab === 'Currency & Region' && (
                        <div className="card setting-card">
                            <div style={{ fontWeight: 600, fontSize: '14.5px', marginBottom: '8px' }}>Currency & Region</div>
                            <div className="setting-row"><div><div className="t">Primary Currency</div><div className="d">INR (₹) - Indian Rupee</div></div><button className="link-quiet">Change</button></div>
                            <div className="setting-row"><div><div className="t">Date Format</div><div className="d">DD/MM/YYYY</div></div><button className="link-quiet">Change</button></div>
                        </div>
                    )}

                    {activeTab === 'Integrations' && (
                        <div className="card setting-card">
                            <div style={{ fontWeight: 600, fontSize: '14.5px', marginBottom: '8px' }}>Integrations</div>
                            <div className="setting-row"><div><div className="t">Google Calendar Sync</div><div className="d">Automatically sync renewal dates with your Google Calendar.</div></div><Toggle defaultOn={false} /></div>
                            <div className="setting-row"><div><div className="t">Bank SMS Importer</div><div className="d">Extract recurring debits from transaction SMS.</div></div><Toggle defaultOn={false} /></div>
                        </div>
                    )}

                    {activeTab === 'Security' && (
                        <div className="card setting-card">
                            <div style={{ fontWeight: 600, fontSize: '14.5px', marginBottom: '8px' }}>Security & Auth</div>
                            <div className="setting-row"><div><div className="t">Two-Factor Authentication (2FA)</div><div className="d">Require authentication app code on sign in.</div></div><Toggle defaultOn={false} /></div>
                            <div className="setting-row"><div><div className="t">Automatic session timeout</div><div className="d">Lock workspace after 30 minutes of inactivity.</div></div><Toggle defaultOn={true} /></div>
                        </div>
                    )}

                    {activeTab === 'Data & Privacy' && (
                        <div className="card setting-card">
                            <div style={{ fontWeight: 600, fontSize: '14.5px', marginBottom: '8px' }}>Data & Privacy</div>
                            <div className="setting-row"><div><div className="t">Anonymous telemetry</div><div className="d">Send crash reports to help improve Kept.</div></div><Toggle defaultOn={false} /></div>
                            <div className="setting-row"><div><div className="t">Data export backup</div><div className="d">Download all subscription records in JSON format.</div></div><button className="btn btn-ghost" style={{ padding: '6px 14px', fontSize: '12px' }}>Download</button></div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
