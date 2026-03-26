import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Zap, AlertTriangle, ShieldAlert } from 'lucide-react';

const MetricCard = ({ title, value, icon, colorClass, delay }) => (
    <motion.div 
        className="card"
        style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay, duration: 0.4 }}
    >
        <div className={`badge ${colorClass}`} style={{ 
            padding: '1rem', 
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            {icon}
        </div>
        <div>
            <p style={{ margin: 0, color: 'var(--text-light)', fontSize: '0.875rem', fontWeight: 500 }}>{title}</p>
            <h2 style={{ margin: '0.25rem 0 0 0', fontSize: '1.75rem', color: 'var(--text-dark)' }}>{value}</h2>
        </div>
    </motion.div>
);

const DashboardMetrics = ({ apis }) => {
    const total = apis.length;
    const active = apis.filter(a => a.status === 'ACTIVE').length;
    const zombie = apis.filter(a => a.status === 'ZOMBIE').length;
    const shadow = apis.filter(a => a.status === 'SHADOW').length;

    return (
        <div className="metrics-grid">
            <MetricCard 
                title="Total Endpoints" 
                value={total} 
                icon={<Activity size={24} color="var(--primary)" />} 
                colorClass=""
                delay={0.1} 
            />
            <MetricCard 
                title="Active APIs" 
                value={active} 
                icon={<Zap size={24} color="var(--success)" />} 
                colorClass="badge-active"
                delay={0.2} 
            />
            <MetricCard 
                title="Zombie APIs" 
                value={zombie} 
                icon={<AlertTriangle size={24} color="var(--danger)" />} 
                colorClass="badge-zombie"
                delay={0.3} 
            />
            <MetricCard 
                title="Shadow APIs" 
                value={shadow} 
                icon={<ShieldAlert size={24} color="var(--warning)" />} 
                colorClass="badge-shadow"
                delay={0.4} 
            />
        </div>
    );
};

export default DashboardMetrics;
