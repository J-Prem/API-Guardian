import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ApiProvider } from './context/ApiContext';
import Login from './pages/Login';
import DashboardLayout from './components/DashboardLayout';
import Overview from './pages/Overview';
import ApiManagement from './pages/ApiManagement';
import RiskAnalysis from './pages/RiskAnalysis';
import AttackSimulation from './pages/AttackSimulation';
import AlertsLogs from './pages/AlertsLogs';
import SettingsActions from './pages/SettingsActions';
import './index.css';

const AppContent = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('overview');

    if (!user) {
        return <Login />;
    }

    const renderPage = () => {
        switch (activeTab) {
            case 'overview': return <Overview />;
            case 'api-management': return <ApiManagement />;
            case 'risk-analysis': return <RiskAnalysis />;
            case 'attack-simulation': return <AttackSimulation />;
            case 'alerts': return <AlertsLogs />;
            case 'settings': return <SettingsActions />;
            default: return <Overview />;
        }
    };

    return (
        <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
            {renderPage()}
        </DashboardLayout>
    );
};

function App() {
    return (
        <AuthProvider>
            <ApiProvider>
                <AppContent />
            </ApiProvider>
        </AuthProvider>
    );
}

export default App;

