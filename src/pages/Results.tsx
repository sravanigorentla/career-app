import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, Briefcase, Download, Home, ArrowRight, TrendingUp, DollarSign, BookOpen, Layers } from 'lucide-react';

const Results: React.FC = () => {
    const { state } = useLocation();
    const recommendation = state?.recommendation || "Software Engineer";
    const details = state?.careerDetails || {
        title: recommendation,
        description: "Your patterns suggest a strong aptitude for technical problem solving and high-level logic.",
        skills: ["Logic", "Analysis", "Deep Work", "Technical Skill"],
        avgSalary: "$90k - $140k",
        growth: "High",
        difficulty: "Challenging",
        learningPath: ["Fundamentals", "Intensive Training", "Project Building", "Industry Certification"]
    };

    return (
        <div className="container" style={{ paddingBottom: '5rem' }}>
            <div className="orb" style={{ width: '500px', height: '500px', background: 'var(--secondary)', bottom: '-200px', left: '-200px', opacity: 0.1 }} />

            <main style={{ maxWidth: '900px', margin: '4rem auto' }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <div className="badge badge-success animate-fade-in" style={{ marginBottom: '1.5rem' }}>
                        <CheckCircle2 size={16} /> Assessment Successfully Completed
                    </div>
                    <h1 className="animate-fade-in-up">Your Career Roadmap</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginTop: '1rem' }}>
                        Based on our AI analysis, we have found your ideal match.
                    </p>
                </div>

                <div className="glass-card-static animate-fade-in-up" style={{ padding: '3rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '3rem' }}>
                        <div>
                            <div className="badge badge-primary" style={{ marginBottom: '1rem' }}>Top Match</div>
                            <h2 style={{ fontSize: '3rem', color: 'var(--text-main)', marginBottom: '1.5rem' }} className="gradient-text">
                                {details.title}
                            </h2>
                            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '2.5rem' }}>
                                {details.description}
                            </p>

                            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Layers size={20} color="var(--primary)" /> Key Skills to Develop
                            </h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2.5rem' }}>
                                {details.skills.map((skill: string, i: number) => (
                                    <span key={i} className="skill-tag">{skill}</span>
                                ))}
                            </div>

                            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <BookOpen size={20} color="var(--secondary)" /> Suggested Learning Path
                            </h3>
                            <div style={{ display: 'grid', gap: '0.5rem' }}>
                                {details.learningPath.map((step: string, i: number) => (
                                    <div key={i} className="learning-step">
                                        <div className="learning-step-number">{i + 1}</div>
                                        <div style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>{step}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div style={{ display: 'grid', gap: '1.5rem', alignContent: 'start' }}>
                            {[
                                { label: 'Avg. Salary', value: details.avgSalary, icon: <DollarSign size={20} />, color: '#34d399' },
                                { label: 'Job Growth', value: details.growth, icon: <TrendingUp size={20} />, color: '#60a5fa' },
                                { label: 'Difficulty', value: details.difficulty, icon: <CheckCircle2 size={20} />, color: '#f87171' }
                            ].map((stat, i) => (
                                <div key={i} className="glass-card" style={{ padding: '1.5rem' }}>
                                    <div style={{ color: stat.color, marginBottom: '0.5rem' }}>{stat.icon}</div>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginBottom: '0.25rem' }}>{stat.label}</div>
                                    <div style={{ fontSize: '1.25rem', fontWeight: '700' }}>{stat.value}</div>
                                </div>
                            ))}

                            <button
                                className="btn btn-primary"
                                style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}
                                onClick={() => window.print()}
                            >
                                <Download size={18} /> Export as PDF
                            </button>
                        </div>
                    </div>
                </div>

                <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                    <Link to="/" className="btn btn-outline">
                        <Home size={18} /> Back to Home
                    </Link>
                </div>
            </main>
        </div>
    );
};

export default Results;
