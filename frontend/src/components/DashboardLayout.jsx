import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Shield, Home, Server, ShieldAlert, Zap, Bell, Settings, LogOut, Search, UserCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const DashboardLayout = ({ children, activeTab, setActiveTab }) => {
    const { user, logout } = useAuth();
    
    const getTabs = () => {
        const tabs = [
            { id: 'overview', label: 'Dashboard', icon: <Home size={18} /> },
            { id: 'api-management', label: 'Inventory', icon: <Server size={18} /> },
            { id: 'risk-analysis', label: 'Risk Analysis', icon: <ShieldAlert size={18} /> },
            { id: 'alerts', label: 'Activity Logs', icon: <Bell size={18} /> },
        ];

        if (user.role === 'Admin' || user.role === 'Analyst') {
            tabs.push({ id: 'attack-simulation', label: 'Simulations', icon: <Zap size={18} /> });
        }
        
        if (user.role === 'Admin') {
            tabs.push({ id: 'settings', label: 'System Config', icon: <Settings size={18} /> });
        }

        return tabs;
    };

    const tabs = getTabs();

    return (
        <div className="flex h-screen bg-background text-text-dark font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-border flex flex-col shrink-0">
                <div className="h-16 flex items-center gap-3 px-6 border-b border-border">
                    <Shield size={22} className="text-primary" />
                    <h1 className="text-lg font-bold tracking-tight text-primary">API GUARDIAN</h1>
                </div>

                <nav className="flex-1 p-4 overflow-y-auto">
                    <p className="px-4 text-[10px] font-bold text-text-light uppercase tracking-widest mb-4">Core Systems</p>
                    <div className="space-y-1">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full nav-item ${activeTab === tab.id ? 'nav-item-active' : 'nav-item-inactive'}`}
                            >
                                {tab.icon}
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </nav>

                <div className="p-4 border-t border-border">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 border border-border rounded-sm mb-4">
                        <div className="w-8 h-8 rounded-none bg-primary flex items-center justify-center text-white shrink-0">
                            <span className="text-[10px] font-bold">{user.role[0]}</span>
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs font-bold truncate">{user.role}</p>
                            <p className="text-[10px] text-text-light truncate">Enterprise User</p>
                        </div>
                    </div>
                    <button 
                        onClick={logout} 
                        className="w-full flex items-center justify-center gap-2 text-xs font-bold text-text-light hover:text-danger py-2 border border-border rounded-sm hover:bg-gray-50 transition-colors"
                    >
                        <LogOut size={14} /> Log Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                <header className="h-16 bg-white border-b border-border flex items-center justify-between px-8 shrink-0">
                    <div className="flex items-center gap-4 flex-1 max-w-xl">
                        <div className="relative w-full">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-light" size={14} />
                            <input 
                                type="text" 
                                placeholder="Search inventory..." 
                                className="w-full pl-9 pr-4 py-1.5 bg-gray-50 border border-border rounded-sm text-xs focus:outline-none focus:border-primary transition-colors"
                            />
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <button className="text-text-light hover:text-text-dark p-2 transition-colors relative">
                            <Bell size={18} />
                            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-danger rounded-full"></span>
                        </button>
                        <div className="h-4 w-px bg-border"></div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-text-light bg-gray-100 px-2 py-1 border border-border">
                            SECURE_NODE_01
                        </span>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-8 view-fade">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
