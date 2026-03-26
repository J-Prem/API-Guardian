import React from 'react';
import { useApi } from '../context/ApiContext';
import { Bot, AlertTriangle, CheckCircle, Activity, ShieldCheck } from 'lucide-react';

const RiskAnalysis = () => {
    const { apis } = useApi();
    const highRiskApis = apis.filter(api => api.riskScore > 30).sort((a, b) => b.riskScore - a.riskScore);

    return (
        <div className="space-y-6 view-fade">
            <header className="flex justify-between items-end border-b border-border pb-6">
                <div>
                    <h1 className="text-2xl font-bold text-text-dark">Threat Intelligence</h1>
                    <p className="text-sm text-text-light mt-1">Deep architectural analysis of identified high-risk endpoints.</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-gray-50 border border-border">
                    <Activity size={12} className="text-primary animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Live Neural Engine Scan</span>
                </div>
            </header>

            <div className="card bg-primary text-white p-6 border-none flex flex-col md:flex-row gap-6 items-center">
                <div className="bg-white/10 p-4 border border-white/20">
                    <Bot size={32} />
                </div>
                <div>
                    <h3 className="text-lg font-bold mb-1 uppercase tracking-tight">Vulnerability Engine V4.2</h3>
                    <p className="text-white/80 text-xs leading-relaxed max-w-2xl">
                        The API Guardian neural engine has evaluated <span className="font-bold text-white">{apis.length}</span> active endpoints. 
                        We detected <span className="font-bold text-white">{highRiskApis.length}</span> endpoints with high-severity security regression patterns and zombie traffic signatures.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {highRiskApis.map((api, index) => (
                    <div key={api.id || index} className="card border-l-4 border-l-danger">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-bold text-sm text-text-dark leading-tight">{api.endpoint}</h3>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className="text-[9px] bg-gray-50 border border-border px-1.5 py-0.5 font-bold text-text-light uppercase">{api.method}</span>
                                    <span className={`badge ${api.status === 'ZOMBIE' ? 'badge-danger' : 'badge-warning'}`}>
                                        {api.status}
                                    </span>
                                </div>
                            </div>
                            <div className="text-xl font-bold text-danger border border-danger/20 px-2 py-1 bg-danger/5">
                                {api.riskScore}
                            </div>
                        </div>

                        <div className="bg-gray-50 border border-border p-3 flex gap-4">
                            <div className="bg-white border border-border p-1.5 self-start shrink-0 text-danger">
                                <AlertTriangle size={14} />
                            </div>
                            <div>
                                <h4 className="text-[9px] font-bold text-text-light uppercase tracking-widest mb-1">Finding Insight</h4>
                                <p className="text-xs text-text-dark leading-relaxed font-medium">
                                    {api.reason}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
            {highRiskApis.length === 0 && (
                <div className="card text-center py-20 border-border bg-gray-50">
                    <div className="w-16 h-16 bg-white border border-border text-success flex items-center justify-center mx-auto mb-4">
                        <CheckCircle size={32} />
                    </div>
                    <h3 className="text-lg font-bold text-text-dark">Clean Environment Report</h3>
                    <p className="text-text-light mt-1 text-sm italic">The AI hasn't detected any significant risk patterns in the last 24 hours.</p>
                </div>
            )}
        </div>
    );
};

export default RiskAnalysis;
