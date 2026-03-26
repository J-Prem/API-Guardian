const API_BASE_URL = 'http://localhost:8080/api';

export const apiService = {
    async getApis() {
        const response = await fetch(`${API_BASE_URL}/apis`);
        return response.json();
    },
    async startScan(path) {
        const response = await fetch(`${API_BASE_URL}/scan?path=${encodeURIComponent(path)}`, {
            method: 'POST'
        });
        return response.text();
    },
    async runAnalysis() {
        const response = await fetch(`${API_BASE_URL}/security/analyze`, {
            method: 'POST'
        });
        return response.text();
    }
};
