import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Shield, Lock, Terminal } from 'lucide-react';

const Login = () => {
    const { login } = useAuth();
    const [selectedRole, setSelectedRole] = useState('Admin');

    const handleLogin = (e) => {
        e.preventDefault();
        login(selectedRole);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background text-text-dark font-sans p-6">
            <div className="w-full max-w-sm">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center p-3 bg-primary text-white rounded-none mb-4">
                        <Shield size={32} />
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-text-dark mb-1">API GUARDIAN</h1>
                    <p className="text-xs font-medium text-text-light uppercase tracking-widest">Enterprise Access Portal</p>
                </div>

                <div className="card border-border shadow-none p-8">
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-text-light mb-4">Select Credentials</label>
                            <div className="space-y-2">
                                {[
                                    { id: 'Admin', label: 'Administrator', icon: <Lock size={16} />, desc: 'Full System Access' },
                                    { id: 'Analyst', label: 'Security Analyst', icon: <Shield size={16} />, desc: 'Threat Monitoring' },
                                    { id: 'Developer', label: 'Systems Dev', icon: <Terminal size={16} />, desc: 'Resource Management' }
                                ].map((role) => (
                                    <label 
                                        key={role.id}
                                        className={`cursor-pointer flex items-center gap-3 p-3 border transition-colors ${
                                            selectedRole === role.id 
                                            ? 'border-primary bg-primary/[0.03]' 
                                            : 'border-border bg-white hover:bg-gray-50'
                                        }`}
                                    >
                                        <input 
                                            type="radio" 
                                            name="role" 
                                            value={role.id} 
                                            checked={selectedRole === role.id} 
                                            onChange={() => setSelectedRole(role.id)} 
                                            className="hidden" 
                                        />
                                        <div className={`p-1.5 ${
                                            selectedRole === role.id ? 'text-primary' : 'text-text-light'
                                        }`}>
                                            {role.icon}
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-bold leading-none">{role.label}</p>
                                            <p className="text-[10px] text-text-light mt-1 uppercase tracking-tighter">
                                                {role.desc}
                                            </p>
                                        </div>
                                        {selectedRole === role.id && (
                                            <div className="w-1.5 h-1.5 bg-primary rounded-none" />
                                        )}
                                    </label>
                                ))}
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            className="btn btn-primary w-full py-3 uppercase tracking-widest text-xs font-bold"
                        >
                            Authorize Entry
                        </button>
                    </form>
                </div>

                <p className="text-center mt-8 text-[9px] font-bold uppercase tracking-[0.2em] text-text-light opacity-50">
                    SECURE KERNEL V4.2.0 • &copy; 2026
                </p>
            </div>
        </div>
    );
};

export default Login;
