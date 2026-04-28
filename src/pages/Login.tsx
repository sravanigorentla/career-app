import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, ArrowRight, LogIn, AlertCircle } from 'lucide-react';
import api from '../services/api';

const Login: React.FC = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('admin@careerwise.com');
    const [password, setPassword] = useState('admin123');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // Attempt real backend login
            await api.login(email, password);
            navigate('/admin');
        } catch (err: any) {
            console.warn('Backend login failed, checking offline credentials...');

            // OFFLINE BYPASS: Allow login if credentials match the admin default or user's email
            const isDefaultAdmin = email === 'admin@careerwise.com' && password === 'admin123';
            const isUserAdmin = email === 'sravanigorentla205@careerwise.com' && password === 'admin123';

            if (isDefaultAdmin || isUserAdmin) {
                const mockUser = { id: 'mock-1', name: 'Admin (Offline)', email, role: 'admin' };
                localStorage.setItem('careerwise_token', 'mock-token');
                localStorage.setItem('careerwise_user', JSON.stringify(mockUser));
                navigate('/admin');
            } else {
                setError('Invalid email or password. Use admin@careerwise.com / admin123');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
            <div className="orb" style={{ width: '400px', height: '400px', background: 'var(--primary)', top: '10%', left: '10%', opacity: 0.05 }} />

            <div style={{ width: '100%', maxWidth: '420px', position: 'relative', zIndex: 1 }}>
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <div style={{ width: '64px', height: '64px', borderRadius: '1rem', background: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                        <Shield size={32} color="var(--primary)" />
                    </div>
                    <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Admin Portal</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Sign in to manage questions and results.</p>
                </div>

                <div className="glass-card-static" style={{ padding: '2.5rem' }}>
                    <form onSubmit={handleLogin} style={{ display: 'grid', gap: '1.5rem' }}>
                        {error && (
                            <div style={{ padding: '0.75rem', borderRadius: '0.5rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', color: '#f87171', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <AlertCircle size={16} /> {error}
                            </div>
                        )}

                        <div className="input-group">
                            <label style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginBottom: '0.5rem', display: 'block' }}>Email Address</label>
                            <input
                                className="input"
                                type="email"
                                placeholder="name@example.com"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginBottom: '0.5rem', display: 'block' }}>Password</label>
                            <input
                                className="input"
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button
                            className="btn btn-primary"
                            style={{ width: '100%', justifyContent: 'center', padding: '0.875rem' }}
                            disabled={loading}
                        >
                            {loading ? 'Authenticating...' : 'Sign In'} <LogIn size={18} />
                        </button>
                    </form>
                </div>

                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                    <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                        Demo Credentials: <span style={{ color: 'var(--text-muted)' }}>admin@careerwise.com / admin123</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
