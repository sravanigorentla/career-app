import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Target, Award, Sparkles, ArrowRight, BarChart3, Users, GraduationCap, Shield } from 'lucide-react';

const Home: React.FC = () => {
    return (
        <div className="container">
            <div className="orb" style={{ width: '400px', height: '400px', background: '#6366f1', top: '-100px', right: '-100px' }} />
            <header className="nav">
                <div className="nav-brand">CareerWise</div>
                <div className="nav-links" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <select className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)', border: '1px solid var(--glass-border)', cursor: 'pointer' }}>
                        <option>English</option>
                        <option>Spanish</option>
                        <option>Hindi</option>
                    </select>
                    <Link to="/assessment" className="btn btn-sm" style={{ color: 'var(--text-muted)' }}>Take Assessment</Link>
                    <Link to="/login" className="btn btn-outline btn-sm"><Shield size={16} /> Admin</Link>
                </div>
            </header>
            <main style={{ marginTop: '6rem', textAlign: 'center' }}>
                <div className="animate-fade-in-up">
                    <div className="badge badge-primary" style={{ marginBottom: '1.5rem' }}><Sparkles size={14} /> AI-Powered Career Assessment</div>
                    <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem' }}>Discover Your <span className="gradient-text">Perfect Career</span> Path</h1>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '680px', marginInline: 'auto' }}>
                        Our intelligent assessment platform analyzes your personality traits and skills to guide you toward a fulfilling career.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <Link to="/assessment" className="btn btn-primary" style={{ padding: '1rem 2rem' }}>Start Assessment <ArrowRight size={20} /></Link>
                        <Link to="/login" className="btn btn-outline" style={{ padding: '1rem 2rem' }}>Admin Dashboard</Link>
                    </div>
                </div>
            </main>
        </div>
    );
};
export default Home;
