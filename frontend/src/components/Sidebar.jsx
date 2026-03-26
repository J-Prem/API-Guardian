import React from 'react';
import { Shield, LayoutDashboard, Database, Activity, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = ({ activeTab, setActiveTab }) => {
    return (
        <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="sidebar"
        >
            <div className="sidebar-logo">
                <div className="icon-container">
                    <Shield size={24} color="white" />
                </div>
                API-Guardian
            </div>
            
            <nav style={{ flex: 1 }}>
                <div 
                    className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
                    onClick={() => setActiveTab('dashboard')}
                >
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </div>
                <div 
                    className={`nav-item ${activeTab === 'endpoints' ? 'active' : ''}`}
                    onClick={() => setActiveTab('endpoints')}
                >
                    <Database size={20} />
                    <span>Endpoints</span>
                </div>
                <div 
                    className={`nav-item ${activeTab === 'risk' ? 'active' : ''}`}
                    onClick={() => setActiveTab('risk')}
                >
                    <Activity size={20} />
                    <span>Risk Analysis</span>
                </div>
            </nav>
            
            <div className="nav-item" style={{ marginTop: 'auto' }}>
                <Settings size={20} />
                <span>Settings</span>
            </div>
        </motion.div>
    );
};

export default Sidebar;
