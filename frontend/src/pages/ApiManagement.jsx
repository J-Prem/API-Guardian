import React, { useState } from 'react';
import { useApi } from '../context/ApiContext';
import { useAuth } from '../context/AuthContext';
import { Search, Filter, Shield, AlertCircle, Database, MoreHorizontal } from 'lucide-react';

const ApiManagement = () => {
    const { apis, disableApi, applyFix } = useApi();
    const { user } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredApis = apis.filter(api => 
        api.endpoint.toLowerCase().includes(searchTerm.toLowerCase()) ||
        api.status.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 view-fade">
            <header className="flex justify-between items-end border-b border-border pb-6">
                <div>
                    <h1 className="text-2xl font-bold text-text-dark">Endpoint Inventory</h1>
                    <p className="text-sm text-text-light mt-1">Global catalog of identified API surfaces and discovery status.</p>
                </div>
                <div className="flex gap-2">
                     <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-light" size={14} />
                        <input 
                            type="text" 
                            placeholder="Filter endpoints..." 
                            className="pl-9 pr-4 py-1.5 bg-gray-50 border border-border rounded-sm text-xs focus:outline-none focus:border-primary w-64 shadow-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="btn btn-secondary py-1.5 px-3">
                        <Filter size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Params</span>
                    </button>
                </div>
            </header>

            <div className="table-container">
                <table className="table-corp">
                    <thead>
                        <tr>
                            <th className="w-1/3">Endpoint String</th>
                            <th>Status</th>
                            <th>Risk Score</th>
                            <th>Threat Vector</th>
                            <th className="text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredApis.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="text-center py-12 text-text-light italic text-xs">No records matching the current parameters.</td>
                            </tr>
                        ) : (
                            filteredApis.map(api => (
                                <tr key={api.id}>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-gray-50 border border-border flex items-center justify-center text-[10px] font-bold text-primary">
                                                {api.method}
                                            </div>
                                            <div>
                                                <p className="font-bold text-text-dark text-sm leading-tight mb-0.5">{api.endpoint}</p>
                                                <p className="text-[10px] text-text-light font-medium tracking-tight">UID: {api.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`badge ${api.status === 'ACTIVE' ? 'badge-active' : api.status === 'ZOMBIE' ? 'badge-danger' : 'badge-warning'}`}>
                                            {api.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="flex items-center gap-2">
                                            <div className="flex-1 bg-gray-100 h-1.5 rounded-none overflow-hidden w-16 border border-border/50">
                                                <div 
                                                    className={`h-full ${api.riskScore > 75 ? 'bg-danger' : api.riskScore > 30 ? 'bg-warning' : 'bg-success'}`} 
                                                    style={{ width: `${api.riskScore}%` }}
                                                ></div>
                                            </div>
                                            <span className="text-[10px] font-bold text-text-dark">
                                                {api.riskScore}%
                                            </span>
                                        </div>
                                    </td>
                                    <td>
                                        <p className="text-[11px] text-text-light font-medium truncate max-w-[180px]">{api.reason}</p>
                                    </td>
                                    <td className="text-right">
                                        <div className="flex justify-end gap-2">
                                            {api.riskScore > 0 && (
                                                <button 
                                                    onClick={() => applyFix(api.id)}
                                                    className="btn btn-primary px-3 py-1 text-[10px] uppercase font-bold tracking-wider"
                                                >
                                                    Remediate
                                                </button>
                                            )}
                                            {user.role === 'Admin' && api.status !== 'DISABLED' && (
                                                <button 
                                                    onClick={() => disableApi(api.id)}
                                                    className="btn btn-secondary border-red-200 text-danger hover:bg-red-50 px-3 py-1 text-[10px] uppercase font-bold tracking-wider"
                                                >
                                                    Drop
                                                </button>
                                            )}
                                            <button className="p-1.5 text-text-light hover:text-text-dark transition-colors">
                                                <MoreHorizontal size={16} />
                                            </button>
                                        </div>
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

export default ApiManagement;
