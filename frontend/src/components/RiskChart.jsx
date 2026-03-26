import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const RiskChart = ({ apis }) => {
    // Generate dummy historical trend data based on current apis for visual effect
    const data = [
        { name: 'Mon', risk: 45 },
        { name: 'Tue', risk: 52 },
        { name: 'Wed', risk: 48 },
        { name: 'Thu', risk: 61 },
        { name: 'Fri', risk: 55 },
        { name: 'Sat', risk: 58 },
        { name: 'Sun', risk: Math.min(100, (apis.length * 5) + 30) },
    ];

    return (
        <motion.div 
            className="card" 
            style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
        >
            <h3 style={{ margin: '0 0 1.5rem 0' }}>Risk Trend Analysis</h3>
            <div style={{ flex: 1, minHeight: '250px' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--primary-light)" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="var(--primary-light)" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                        <XAxis dataKey="name" stroke="var(--text-light)" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                        <YAxis stroke="var(--text-light)" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                        <Tooltip 
                            contentStyle={{ background: 'var(--white)', border: '1px solid var(--border)', borderRadius: '4px', color: 'var(--text-dark)', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}
                            itemStyle={{ color: 'var(--primary)' }}
                        />
                        <Area type="monotone" dataKey="risk" stroke="var(--primary)" strokeWidth={2} fillOpacity={1} fill="url(#colorRisk)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
};

export default RiskChart;
