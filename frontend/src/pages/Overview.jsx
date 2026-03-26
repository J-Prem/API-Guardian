import React from 'react';
import { useApi } from '../context/ApiContext';
import { Shield, Zap, AlertTriangle, CheckCircle, Search, ArrowUpRight } from 'lucide-react';

const Overview = () => {
    const { apis } = useApi();

    const totalApis = apis.length;
    const activeApis = apis.filter(a => a.status === 'ACTIVE').length;
    const zombieApis = apis.filter(a => a.status === 'ZOMBIE').length;
    const shadowApis = apis.filter(a => a.status === 'SHADOW').length;
    const highRiskApis = apis.filter(a => a.riskScore > 75).length;

    return (
        <div className="space-y-6 view-fade">
            <header className="flex justify-between items-end border-b border-border pb-6">
                <div>
                    <h1 className="text-2xl font-bold text-text-dark">System Overview</h1>
                    <p className="text-sm text-text-light mt-1">Real-time infrastructure security and observability metrics.</p>
                </div>
                <div className="flex gap-2">
                    <button className="btn btn-secondary text-[10px] uppercase font-bold tracking-wider">Export PDF</button>
                    <button className="btn btn-primary text-[10px] uppercase font-bold tracking-wider">Refresh Data</button>
                </div>
            </header>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Total Endpoints', value: totalApis, icon: <Search size={18} />, color: 'primary' },
                    { label: 'Identified Threats', value: zombieApis + shadowApis, icon: <AlertTriangle size={18} />, color: 'danger' },
                    { label: 'Critical Risks', value: highRiskApis, icon: <Zap size={18} />, color: 'warning' },
                    { label: 'Healthy Nodes', value: activeApis, icon: <CheckCircle size={18} />, color: 'success' }
                ].map((m, i) => (
                    <div key={i} className="card">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-2 bg-gray-50 border border-border text-${m.color === 'primary' ? 'primary' : m.color}`}>
                                {m.icon}
                            </div>
                            <span className="text-[10px] font-bold text-success flex items-center gap-1">
                                <ArrowUpRight size={10} /> 4.2%
                            </span>
                        </div>
                        <h3 className="text-2xl font-bold text-text-dark">{m.value}</h3>
                        <p className="text-[10px] font-bold text-text-light uppercase tracking-widest mt-1">{m.label}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Infrastructure Load (Muted Bar Chart) */}
                <div className="card lg:col-span-2">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xs font-bold text-text-dark uppercase tracking-wider">Infrastructure Activity</h3>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-primary"></div>
                                <span className="text-[10px] font-bold text-text-light">TRAFFIC</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-gray-300"></div>
                                <span className="text-[10px] font-bold text-text-light">BASELINE</span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="h-64 flex items-end gap-2 px-2">
                        {[40, 60, 45, 90, 65, 30, 80, 50, 70, 40, 85, 60, 75, 50, 95, 40].map((h, i) => (
                            <div key={i} className="flex-1 bg-gray-100 relative group">
                                <div className="absolute inset-x-0 bottom-0 bg-primary opacity-20 group-hover:opacity-40 transition-opacity" style={{ height: `${h}%` }}></div>
                                <div className="absolute inset-x-0 bottom-0 bg-primary" style={{ height: `${h/2}%` }}></div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 border-t border-border pt-4">
                         {['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'].map(t => (
                             <span key={t} className="text-[9px] font-bold text-text-light">{t}</span>
                         ))}
                    </div>
                </div>

                {/* Risk Posture (Flat Donut) */}
                <div className="card">
                    <h3 className="text-xs font-bold text-text-dark uppercase tracking-wider mb-8">Asset Risk Posture</h3>
                    <div className="flex justify-center mb-8">
                        <div className="relative w-40 h-40">
                            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                                <circle cx="18" cy="18" r="16" fill="none" className="stroke-gray-100" strokeWidth="4"></circle>
                                <circle cx="18" cy="18" r="16" fill="none" className="stroke-primary" strokeWidth="4" strokeDasharray="30 100"></circle>
                                <circle cx="18" cy="18" r="16" fill="none" className="stroke-warning" strokeWidth="4" strokeDasharray="45 100" strokeDashoffset="-30"></circle>
                                <circle cx="18" cy="18" r="16" fill="none" className="stroke-danger" strokeWidth="4" strokeDasharray="25 100" strokeDashoffset="-75"></circle>
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-3xl font-bold text-text-dark">74</span>
                                <span className="text-[9px] font-bold text-text-light uppercase tracking-widest mt-1">HEALTH</span>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-3">
                        {[
                            { label: 'Authorized', val: '30%', color: 'primary' },
                            { label: 'Unknown/Zombie', val: '25%', color: 'danger' },
                            { label: 'Unsecured Shadow', val: '45%', color: 'warning' }
                        ].map((post, idx) => (
                            <div key={idx} className="flex items-center justify-between border-b border-border pb-2 last:border-0">
                                <div className="flex items-center gap-2">
                                    <div className={`w-2.5 h-2.5 bg-${post.color}`}></div>
                                    <span className="text-[10px] font-bold text-text-light uppercase">{post.label}</span>
                                </div>
                                <span className="text-[10px] font-bold text-text-dark">{post.val}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Overview;
