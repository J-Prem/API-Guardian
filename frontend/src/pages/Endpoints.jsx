import React from 'react';
import { motion } from 'framer-motion';
import ApiTable from '../components/ApiTable';
import { PlayCircle } from 'lucide-react';

const Endpoints = ({ apis, onScan, loading }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
        >
            <header className="header" style={{ paddingBottom: '0' }}>
                <div>
                    <h2 className="page-title">API Endpoints</h2>
                    <p className="subtitle">Detailed view and discovery of your system's APIs</p>
                </div>
                <button className="btn btn-primary" onClick={onScan} disabled={loading}>
                    <PlayCircle size={16} />
                    {loading ? 'Scanning...' : 'Launch Security Scan'}
                </button>
            </header>

            <div style={{ flex: 1 }}>
                <ApiTable apis={apis} />
            </div>
        </motion.div>
    );
};

export default Endpoints;
