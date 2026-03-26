import React from 'react';
import { Settings, Shield, HardDrive, Filter, Globe, Lock, Cpu, AlertCircle, ChevronRight } from 'lucide-react';

const SettingsActions = () => {
    return (
        <div className="space-y-6 max-w-6xl view-fade">
             <header className="flex justify-between items-end border-b border-border pb-6">
                <div>
                    <h1 className="text-2xl font-bold text-text-dark">Governance & Policy</h1>
                    <p className="text-sm text-text-light mt-1">Configure global security thresholds and automated response protocols.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Navigation */}
                <div className="space-y-1">
                    <button className="w-full flex items-center justify-between px-4 py-2.5 bg-gray-50 border border-border rounded-none font-bold text-primary transition-all text-xs group">
                        <div className="flex items-center gap-3">
                            <Shield size={14} /> Security Baseline
                        </div>
                        <ChevronRight size={12} />
                    </button>
                    {[
                        { icon: <Lock size={14} />, label: 'Access Control' },
                        { icon: <Globe size={14} />, label: 'Network Mesh' },
                        { icon: <Cpu size={14} />, label: 'Resource Quotas' }
                    ].map((item, i) => (
                        <button key={i} className="w-full flex items-center gap-3 px-4 py-2.5 text-text-light hover:bg-gray-50 border border-transparent hover:border-border transition-all text-xs font-bold uppercase tracking-wider">
                            {item.icon} {item.label}
                        </button>
                    ))}
                </div>

                {/* Configuration Area */}
                <div className="md:col-span-3 space-y-6">
                    <section className="card bg-white border border-border p-6 h-full">
                        <div className="flex items-center gap-3 mb-8 pb-4 border-b border-border">
                            <h2 className="text-xs font-bold text-text-dark uppercase tracking-widest">Automation Engine Parameters</h2>
                        </div>
                        
                        <div className="space-y-6">
                            <div className="flex items-center justify-between p-4 bg-gray-50 border border-border">
                                <div className="max-w-[70%]">
                                    <h4 className="font-bold text-text-dark text-xs">AI Self-Healing Protocols</h4>
                                    <p className="text-[10px] text-text-light mt-1 leading-normal font-medium">Automatically deploy identified remediation scripts when risk score exceeds 90%.</p>
                                </div>
                                <div className="w-10 h-5 bg-primary p-1 border border-primary relative">
                                    <div className="absolute right-1 top-1 w-3 h-3 bg-white"></div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-gray-100 border border-border opacity-50 grayscale">
                                <div className="max-w-[70%]">
                                    <h4 className="font-bold text-text-dark text-xs">Deep Packet Inspection (L7)</h4>
                                    <p className="text-[10px] text-text-light mt-1 leading-normal font-medium">Stateful analysis of every incoming request. High resource overhead for current node.</p>
                                </div>
                                <div className="w-10 h-5 bg-gray-300 p-1 border border-gray-400 relative">
                                    <div className="absolute left-1 top-1 w-3 h-3 bg-white"></div>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-border flex gap-3">
                                <button className="btn btn-primary py-2 px-6 text-[10px] uppercase tracking-widest font-bold">
                                    Save Configuration
                                </button>
                                <button className="btn btn-secondary py-2 px-6 text-[10px] uppercase tracking-widest font-bold">
                                    Reset Defaults
                                </button>
                            </div>
                        </div>
                    </section>

                    <section className="border border-danger/20 p-6 bg-danger/[0.02]">
                        <div className="flex items-center gap-3 mb-2">
                            <AlertCircle className="text-danger" size={14} />
                            <h2 className="font-bold text-danger text-xs uppercase tracking-widest">Critical Override Zone</h2>
                        </div>
                        <p className="text-[11px] text-text-light mb-6 font-medium">The following actions are destructive and will force a global baseline reset for all discovered assets.</p>
                        <button className="btn btn-secondary border-danger/30 text-danger hover:bg-danger/5 py-2 px-6 text-[10px] uppercase tracking-widest font-bold">
                            Flush Discovery Cache
                        </button>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default SettingsActions;
