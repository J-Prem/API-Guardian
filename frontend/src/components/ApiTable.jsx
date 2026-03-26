import React from 'react';
import { motion } from 'framer-motion';
import { Shield, ShieldAlert, AlertTriangle } from 'lucide-react';

const getRiskIcon = (status) => {
    switch (status) {
        case 'ACTIVE': return <Shield size={16} color="var(--success)" />;
        case 'ZOMBIE': return <AlertTriangle size={16} color="var(--danger)" />;
        case 'SHADOW': return <ShieldAlert size={16} color="var(--warning)" />;
        default: return <Shield size={16} />;
    }
};

const ApiTable = ({ apis }) => {
    return (
        <motion.div 
            className="card" 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
        >
            <h3 style={{ margin: '0 0 1.5rem 0' }}>Discovered Endpoints</h3>
            <div className="table-container">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Endpoint</th>
                            <th>Method</th>
                            <th>Status</th>
                            <th>Risk Indicator</th>
                            <th>Last Used</th>
                        </tr>
                    </thead>
                    <tbody>
                        {apis.length === 0 ? (
                            <tr>
                                <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-light)' }}>
                                    No APIs discovered yet. Run a scan to populate this table.
                                </td>
                            </tr>
                        ) : apis.map((api, index) => (
                            <motion.tr 
                                key={api.id || index} 
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.7 + (index * 0.05) }}
                            >
                                <td style={{ fontWeight: 500, color: 'var(--primary)' }}>{api.endpoint}</td>
                                <td>
                                    <span style={{ 
                                        fontFamily: 'monospace', 
                                        background: 'var(--background)', 
                                        padding: '0.2rem 0.5rem', 
                                        borderRadius: '2px',
                                        fontSize: '0.85rem',
                                        border: '1px solid var(--border)'
                                    }}>
                                        {api.method}
                                    </span>
                                </td>
                                <td>
                                    <span className={`badge badge-${api.status.toLowerCase()}`}>
                                        {api.status}
                                    </span>
                                </td>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        {getRiskIcon(api.status)}
                                        <div style={{ width: '60px', height: '6px', background: 'var(--background)', borderRadius: '2px', overflow: 'hidden' }}>
                                            <div style={{ 
                                                width: api.status === 'ZOMBIE' ? '90%' : api.status === 'SHADOW' ? '60%' : '15%', 
                                                height: '100%', 
                                                background: api.status === 'ZOMBIE' ? 'var(--danger)' : api.status === 'SHADOW' ? 'var(--warning)' : 'var(--success)'
                                            }} />
                                        </div>
                                    </div>
                                </td>
                                <td style={{ color: 'var(--text-light)' }}>
                                    {api.lastUsed ? new Date(api.lastUsed).toLocaleDateString() : 'Unknown'}
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </motion.div>
    );
};

export default ApiTable;
