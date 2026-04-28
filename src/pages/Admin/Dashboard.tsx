import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    BarChart3, Users, Database, LogOut, Shield,
    TrendingUp, Clock, ChevronRight, UserCircle, Settings,
    PieChart, Activity
} from 'lucide-react';
import api from '../../services/api';

const Dashboard: React.FC = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const user = api.getUser();

    useEffect(() => {
        if (!api.isLoggedIn()) {
            navigate('/login');
            return;
        }

        const fetchStats = async () => {
            try {
                const data = await api.getStats();
                setStats(data);
            } catch (err) {
                console.warn('Failed to fetch real stats, using demo data');
                // Mock stats for demo
                setStats({
                    stats: { totalAssessments: 1284, totalStudents: 856, totalQuestions: 22, avgCompletionRate: '94%' },
                    recentResults: [
                        { _id: '1', studentName: 'John Doe', recommendation: 'Software Engineer', completedAt: new Date().toISOString() },
                        { _id: '2', studentName: 'Jane Smith', recommendation: 'Data Scientist', completedAt: new Date().toISOString() },
                        { _id: '3', studentName: 'Alice Green', recommendation: 'UX Designer', completedAt: new Date().toISOString() }
                    ]
                });
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, [navigate]);

    const handleLogout = () => {
        api.logout();
        navigate('/login');
    };

    if (loading) return <div className="container" style={{ textAlign: 'center', padding: '10rem' }}>Loading Dashboard...</div>;

    return (
        <div className="container" style={{ paddingBottom: '5rem' }}>
            <header className="nav">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '0.5rem', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Shield size={18} color="white" />
                    </div>
                    <div className="nav-brand">Admin Center</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        <UserCircle size={18} /> {user?.name || 'Admin'}
                    </div>
                    <button className="btn btn-outline btn-sm" onClick={handleLogout}>
                        <LogOut size={16} /> Logout
                    </button>
                </div>
            </header>

            <main style={{ marginTop: '3rem' }}>
                <div style={{ marginBottom: '2.5rem' }}>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Welcome back, Admin</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Here is an overview of your platform performance.</p>
                </div>

                {/* Stats Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                    {[
                        { label: 'Total Assessments', value: stats.stats.totalAssessments, icon: <Activity color="#6366f1" />, trend: '+12% this week' },
                        { label: 'Registered Students', value: stats.stats.totalStudents, icon: <Users color="#10b981" />, trend: '+5% this week' },
                        { label: 'Active Questions', value: stats.stats.totalQuestions, icon: <Database color="#f59e0b" />, trend: 'Healthy' },
                        { label: 'Avg. Completion', value: stats.stats.avgCompletionRate, icon: <PieChart color="#ec4899" />, trend: '+2% better' }
                    ].map((card, i) => (
                        <div key={i} className="glass-card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '0.75rem', background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    {card.icon}
                                </div>
                                <span style={{ fontSize: '0.75rem', color: 'var(--secondary)', fontWeight: '600' }}>{card.trend}</span>
                            </div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginBottom: '0.25rem' }}>{card.label}</div>
                            <div style={{ fontSize: '1.875rem', fontWeight: '700' }}>{card.value}</div>
                        </div>
                    ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
                    {/* Recent Results Table */}
                    <div className="glass-card-static" style={{ padding: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><TrendingUp size={20} color="var(--primary)" /> Recent Submissions</h3>
                            <button className="btn btn-sm" style={{ fontSize: '0.8rem', opacity: 0.7 }}>View All</button>
                        </div>
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--glass-border)' }}>
                                        <th style={{ padding: '1rem 0.5rem', color: 'var(--text-dim)', fontSize: '0.85rem' }}>Student Name</th>
                                        <th style={{ padding: '1rem 0.5rem', color: 'var(--text-dim)', fontSize: '0.85rem' }}>Career Result</th>
                                        <th style={{ padding: '1rem 0.5rem', color: 'var(--text-dim)', fontSize: '0.85rem' }}>Date</th>
                                        <th style={{ padding: '1rem 0.5rem' }}></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {stats.recentResults.map((result: any) => (
                                        <tr key={result._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                                            <td style={{ padding: '1rem 0.5rem', fontWeight: '500' }}>{result.studentName}</td>
                                            <td style={{ padding: '1rem 0.5rem' }}>
                                                <span className="badge badge-primary" style={{ fontSize: '0.75rem' }}>{result.recommendation}</span>
                                            </td>
                                            <td style={{ padding: '1rem 0.5rem', color: 'var(--text-dim)', fontSize: '0.85rem' }}>
                                                {new Date(result.completedAt).toLocaleDateString()}
                                            </td>
                                            <td style={{ padding: '1rem 0.5rem', textAlign: 'right' }}>
                                                <ChevronRight size={18} color="var(--text-dim)" style={{ cursor: 'pointer' }} />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Quick Settings Card */}
                    <div style={{ display: 'grid', gap: '1.5rem', alignContent: 'start' }}>
                        <div className="glass-card" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), transparent)' }}>
                            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Settings size={20} /> System Status
                            </h3>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                                Your connection to the primary database is currently in <b>Demo Mode</b>.
                            </div>
                            <button className="btn btn-primary btn-sm" style={{ width: '100%', justifyContent: 'center' }}>Check Connection</button>
                        </div>

                        <div className="glass-card" style={{ padding: '1.5rem' }}>
                            <h3 style={{ marginBottom: '1rem' }}>Admin Tools</h3>
                            <div style={{ display: 'grid', gap: '0.75rem' }}>
                                <button className="btn btn-outline btn-sm" style={{ justifyContent: 'start' }}><Database size={16} /> Manage Questions</button>
                                <button className="btn btn-outline btn-sm" style={{ justifyContent: 'start' }}><Users size={16} /> Student Database</button>
                                <button className="btn btn-outline btn-sm" style={{ justifyContent: 'start' }}><BarChart3 size={16} /> Analytics Export</button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
