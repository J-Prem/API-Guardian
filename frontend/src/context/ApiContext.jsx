import React, { createContext, useState, useContext } from 'react';

const ApiContext = createContext(null);

const initialApis = [
    { id: 1, endpoint: '/api/v1/auth/login', method: 'POST', status: 'ACTIVE', riskScore: 15, lastUsed: '2023-11-20T10:00:00Z', reason: 'Standard authentication endpoint. Secure.' },
    { id: 2, endpoint: '/api/v1/payments/process', method: 'POST', status: 'ACTIVE', riskScore: 25, lastUsed: '2023-11-20T10:05:00Z', reason: 'Handles sensitive financial data. Requires strict monitoring.' },
    { id: 3, endpoint: '/legacy/v1/users', method: 'GET', status: 'ZOMBIE', riskScore: 92, lastUsed: '2022-01-15T00:00:00Z', reason: 'Deprecated endpoint. Vulnerable to BOLA attacks.' },
    { id: 4, endpoint: '/mkt/campaigns', method: 'GET', status: 'SHADOW', riskScore: 65, lastUsed: '2023-11-19T14:30:00Z', reason: 'Undocumented API used by marketing integrations.' },
    { id: 5, endpoint: '/test/ping', method: 'GET', status: 'ZOMBIE', riskScore: 85, lastUsed: '2021-05-10T11:00:00Z', reason: 'Development endpoint exposed in production.' },
    { id: 6, endpoint: '/api/v2/users/profile', method: 'PUT', status: 'ACTIVE', riskScore: 10, lastUsed: '2023-11-21T09:12:00Z', reason: 'Standard profile update. Properly authenticated.' }
];

export const ApiProvider = ({ children }) => {
    const [apis, setApis] = useState(initialApis);
    const [alerts, setAlerts] = useState([
        { id: 101, type: 'warning', message: 'High risk zombie API detected: /legacy/v1/users', timestamp: new Date().toISOString() },
        { id: 102, type: 'info', message: 'System scan completed successfully.', timestamp: new Date(Date.now() - 3600000).toISOString() }
    ]);

    const addAlert = (type, message) => {
        setAlerts(prev => [{ id: Date.now(), type, message, timestamp: new Date().toISOString() }, ...prev]);
    };

    const disableApi = (id) => {
        setApis(prev => prev.map(api => 
            api.id === id ? { ...api, status: 'DISABLED', riskScore: 0, reason: 'Manually disabled by administrator.' } : api
        ));
        addAlert('success', `API endpoint disabled (ID: ${id})`);
    };

    const applyFix = (id) => {
        setApis(prev => prev.map(api => 
            api.id === id ? { ...api, status: 'ACTIVE', riskScore: 5, reason: 'Security patch applied. Risks mitigated.' } : api
        ));
        addAlert('success', `Security fix applied to API (ID: ${id})`);
    };

    const simulateAttack = (attackType) => {
        const isSuccess = Math.random() > 0.5;
        if (attackType === 'SQL Injection') {
            if (isSuccess) {
                addAlert('error', 'CRITICAL: SQL Injection attempt bypassed WAF on /api/v1/users!');
            } else {
                addAlert('success', 'SQL Injection attempt blocked by API-Guardian on /api/v1/users.');
            }
        } else if (attackType === 'Brute Force') {
            addAlert('warning', 'Multiple failed login attempts detected. Rate limiting applied to /api/v1/auth/login.');
        }
        return isSuccess;
    };

    return (
        <ApiContext.Provider value={{ apis, alerts, disableApi, applyFix, simulateAttack }}>
            {children}
        </ApiContext.Provider>
    );
};

export const useApi = () => useContext(ApiContext);
