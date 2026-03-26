import React, { useState } from 'react';
import { useApi } from '../context/ApiContext';
import { ShieldAlert, Database, ShieldCheck, Zap, Terminal, AlertCircle, Play } from 'lucide-react';

const AttackSimulation = () => {
    const { simulateAttack } = useApi();
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleAttack = (type) => {
        setLoading(true);
        setResult(null);
        setTimeout(() => {
            const isSuccess = simulateAttack(type);
            setResult({ type, isSuccess });
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="space-y-6 view-fade">
             <header className="flex justify-between items-end border-b border-border pb-6">
                <div>
                    <h1 className="text-2xl font-bold text-text-dark">Security Sandbox</h1>
                    <p className="text-sm text-text-light mt-1">Safely verify infrastructure defenses against targeted attack vectors.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* SQL Injection Panel */}
                <div className="card flex flex-col border border-border">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="bg-gray-50 border border-border text-primary p-3">
                            <Database size={20} />
                        </div>
                        <div>
                            <h2 className="font-bold text-sm text-text-dark uppercase tracking-tight">SQL Injection</h2>
                            <p className="text-[10px] font-bold text-text-light uppercase tracking-widest">Scope: /api/v1/users</p>
                        </div>
                    </div>
                    <p className="text-xs text-text-light mb-8 flex-1 leading-relaxed">
                        Executes parameterized bypass queries and boolean-based blind injection attempts to extract high-privilege credentials from legacy clusters.
                    </p>
                    <button 
                        onClick={() => handleAttack('SQL Injection')}
                        disabled={loading}
                        className="btn btn-primary w-full py-3 uppercase tracking-widest text-[10px] font-bold flex items-center justify-center gap-2"
                    >
                        {loading ? 'Processing Vector...' : <><Play size={12} fill="currentColor" /> Initiate Payload</>}
                    </button>
                </div>

                {/* Brute Force Panel */}
                <div className="card flex flex-col border border-border">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="bg-gray-50 border border-border text-primary p-3">
                            <Zap size={20} />
                        </div>
                        <div>
                            <h2 className="font-bold text-sm text-text-dark uppercase tracking-tight">Brute Force</h2>
                            <p className="text-[10px] font-bold text-text-light uppercase tracking-widest">Scope: /api/v1/auth/login</p>
                        </div>
                    </div>
                    <p className="text-xs text-text-light mb-8 flex-1 leading-relaxed">
                        Iterative dictionary-based credential guessing utilizing unique IP signatures to test rate-limiting thresholds and firewall policy drops.
                    </p>
                    <button 
                        onClick={() => handleAttack('Brute Force')}
                        disabled={loading}
                        className="btn btn-secondary w-full py-3 uppercase tracking-widest text-[10px] font-bold flex items-center justify-center gap-2"
                    >
                        {loading ? 'Testing Constraints...' : <><Play size={12} fill="currentColor" /> Initiate Payload</>}
                    </button>
                </div>
            </div>

            {/* Results Console */}
            {result && (
                <div className={`mt-8 border p-6 bg-white ${result.isSuccess ? 'border-danger/30 border-l-4 border-l-danger' : 'border-success/30 border-l-4 border-l-success'}`}>
                    <div className="flex items-start gap-4">
                        <div className={`p-2 ${result.isSuccess ? 'text-danger bg-danger/5 border border-danger/10' : 'text-success bg-success/5 border border-success/10'}`}>
                            {result.isSuccess ? <ShieldAlert size={20} /> : <ShieldCheck size={20} />}
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                                <h3 className={`text-sm font-bold uppercase tracking-tight ${result.isSuccess ? 'text-danger' : 'text-success'}`}>
                                    {result.isSuccess ? 'Vulnerability Confirmed' : 'Attack Mitigated Successfully'}
                                </h3>
                                <span className="text-[9px] font-bold text-text-light uppercase bg-gray-50 px-2 py-1 border border-border">
                                    Vector: {result.type}
                                </span>
                            </div>
                            <p className="text-xs text-text-dark leading-relaxed font-medium">
                                {result.isSuccess 
                                    ? `Simulation successful. The payload bypassed current baseline filters. Recommendation: Immediate stateful packet drop for the sourcing subnet.`
                                    : `Simulation stopped. The heuristic engine identified the attack profile and dropped all related traffic at the edge.`}
                            </p>
                            <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-text-light uppercase tracking-widest">
                                <AlertCircle size={10} />
                                Audit log generated: #SEC-SANDBOX-{Math.floor(Math.random() * 10000)}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AttackSimulation;
