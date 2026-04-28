const API_BASE = '/api';

class ApiService {
    private token: string | null = null;
    constructor() { this.token = localStorage.getItem('careerwise_token'); }
    setToken(token: string) { this.token = token; localStorage.setItem('careerwise_token', token); }
    clearToken() { this.token = null; localStorage.removeItem('careerwise_token'); localStorage.removeItem('careerwise_user'); }
    private getHeaders(): HeadersInit {
        const headers: HeadersInit = { 'Content-Type': 'application/json' };
        if (this.token) headers['Authorization'] = `Bearer ${this.token}`;
        return headers;
    }
    async login(email: string, password: string) {
        const res = await fetch(`${API_BASE}/auth?action=login`, { method: 'POST', headers: this.getHeaders(), body: JSON.stringify({ email, password }) });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        this.setToken(data.token);
        localStorage.setItem('careerwise_user', JSON.stringify(data.user));
        return data;
    }
    getUser() { const user = localStorage.getItem('careerwise_user'); return user ? JSON.parse(user) : null; }
    isLoggedIn() { return !!this.token; }
    async getQuestions() { const res = await fetch(`${API_BASE}/questions`, { headers: this.getHeaders() }); return res.json(); }
    async getStats() { const res = await fetch(`${API_BASE}/stats`, { headers: this.getHeaders() }); return res.json(); }
    logout() { this.clearToken(); }
}

export const api = new ApiService();
export default api;
