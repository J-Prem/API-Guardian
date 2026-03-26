import React from 'react';
import { useApi } from '../context/ApiContext';
import { Bell, Info, AlertTriangle, ShieldAlert, CheckCircle, Clock } from 'lucide-react';

const AlertsLogs = () => {
    const { alerts } = useApi();

    const getIcon = (type) => {
        switch (type) {
            case 'CRITICAL': return <ShieldAlert size={16} className="text-danger" />;
            case 'WARNING': return <AlertTriangle size={16} className="text-warning" />;
            case 'INFO': return <Info size={16} className="text-primary" />;
            case 'SUCCESS': return <CheckCircle size={16} className="text-success" />;
            default: return <Bell size={16} className="text-text-light" />;
        }
    };

    return (
        <div className="space-y-6 view-fade">
             <header className="flex justify-between items-end border-b border-border pb-6">
                <div>
                    <h1 className="text-2xl font-bold text-text-dark">Event Monitoring Stream</h1>
                    <p className="text-sm text-text-light mt-1">Real-time audit log of all identified threats and platform actions.</p>
                </div>
                <div className="flex gap-2">
                    <button className="btn btn-secondary text-[10px] font-bold uppercase tracking-wider py-1.5 px-3">
                        Export CSV
                    </button>
                    <button className="btn btn-secondary text-[10px] font-bold uppercase tracking-wider py-1.5 px-3">
                        Filters
                    </button>
                </div>
            </header>

            <div className="table-container">
                <table className="table-corp">
                    <thead>
                        <tr>
                            <th className="w-16 text-center">Sev</th>
                            <th className="w-32">Timestamp</th>
                            <th>Protocol Event</th>
                            <th className="text-right">Execution Node</th>
                        </tr>
                    </thead>
                    <tbody>
                        {alerts.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="text-center py-12 text-text-light italic text-xs">No active event stream data.</td>
                            </tr>
                        ) : (
                            alerts.map((alert, index) => (
                                <tr key={alert.id || index} className={alert.type === 'CRITICAL' ? 'bg-danger/[0.02]' : ''}>
                                    <td className="text-center">
                                        <div className="flex justify-center">
                                            {getIcon(alert.type)}
                                        </div>
                                    </td>
                                    <td>
                                        <div className="flex items-center gap-2 text-text-light font-bold text-[10px]">
                                            <Clock size={10} />
                                            <span>{alert.time}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <div>
                                            <p className="font-bold text-text-dark text-xs mb-1">{alert.message}</p>
                                            <span className={`text-[9px] font-bold uppercase tracking-tighter px-1.5 border ${
                                                alert.type === 'CRITICAL' ? 'border-danger/30 text-danger bg-danger/5' :
                                                alert.type === 'WARNING' ? 'border-warning/30 text-warning bg-warning/5' :
                                                alert.type === 'SUCCESS' ? 'border-success/30 text-success bg-success/5' :
                                                'border-primary/30 text-primary bg-primary/5'
                                            }`}>
                                                {alert.type}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="text-right">
                                        <span className="font-mono text-[9px] text-text-light bg-gray-50 px-2 py-0.5 border border-border">KERNEL_V04_X64</span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AlertsLogs;
