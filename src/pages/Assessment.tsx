import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Brain, Clock } from 'lucide-react';
import type { Question } from '../types';

const fallbackQuestions: Question[] = [
    {
        id: 1, text: "Which environment do you prefer working in?", type: "personality", category: "Work Environment",
        options: [
            { text: "Fast-paced and dynamic", value: "dynamic", category: "Software Engineer", weight: 3 },
            { text: "Quiet and focused", value: "focused", category: "Data Scientist", weight: 3 },
            { text: "Collaborative and social", value: "social", category: "Project Manager", weight: 3 },
            { text: "Structured and orderly", value: "structured", category: "Systems Analyst", weight: 3 }
        ]
    },
    {
        id: 2, text: "What kind of problems do you enjoy solving most?", type: "skill", category: "Problem Solving",
        options: [
            { text: "Technical or logical puzzles", value: "logic", category: "Software Engineer", weight: 3 },
            { text: "Analyzing patterns and data", value: "data", category: "Data Scientist", weight: 3 },
            { text: "Organizing people and schedules", value: "people", category: "Project Manager", weight: 3 },
            { text: "Designing user experiences", value: "design", category: "UX Designer", weight: 3 }
        ]
    },
    {
        id: 3, text: "How do you feel about learning new technologies?", type: "personality", category: "Adaptability",
        options: [
            { text: "I love it and do it constantly", value: "high", category: "Software Engineer", weight: 3 },
            { text: "I like it when it's necessary", value: "medium", category: "IT Consultant", weight: 2 },
            { text: "I prefer sticking to what I know", value: "low", category: "Quality Assurance", weight: 1 }
        ]
    },
    {
        id: 4, text: "How do you prefer to communicate at work?", type: "personality", category: "Communication",
        options: [
            { text: "Written documentation and emails", value: "written", category: "Technical Writer", weight: 3 },
            { text: "Face-to-face meetings", value: "verbal", category: "Project Manager", weight: 3 },
            { text: "Code and technical specs", value: "code", category: "Software Engineer", weight: 3 },
            { text: "Visual diagrams and prototypes", value: "visual", category: "UX Designer", weight: 3 }
        ]
    },
    {
        id: 5, text: "What motivates you most in your work?", type: "personality", category: "Motivation",
        options: [
            { text: "Building innovative products", value: "innovation", category: "Software Engineer", weight: 3 },
            { text: "Finding insights from data", value: "insights", category: "Data Scientist", weight: 3 },
            { text: "Leading and mentoring teams", value: "leadership", category: "Project Manager", weight: 3 },
            { text: "Creating beautiful interfaces", value: "aesthetics", category: "UX Designer", weight: 3 }
        ]
    },
    {
        id: 6, text: "Which subject did you enjoy most in school?", type: "skill", category: "Academic Interest",
        options: [
            { text: "Mathematics and Logic", value: "math", category: "Data Scientist", weight: 3 },
            { text: "Computer Science", value: "cs", category: "Software Engineer", weight: 3 },
            { text: "Arts and Design", value: "art", category: "UX Designer", weight: 3 },
            { text: "Business and Management", value: "business", category: "Project Manager", weight: 3 }
        ]
    },
    {
        id: 7, text: "How do you handle deadlines and pressure?", type: "personality", category: "Stress Management",
        options: [
            { text: "I thrive under pressure", value: "thrive", category: "Software Engineer", weight: 2 },
            { text: "I plan ahead to avoid stress", value: "plan", category: "Project Manager", weight: 3 },
            { text: "I focus on quality over speed", value: "quality", category: "Quality Assurance", weight: 3 },
            { text: "I break tasks into pieces", value: "breakdown", category: "Systems Analyst", weight: 2 }
        ]
    },
    {
        id: 8, text: "Which skill would you most like to develop?", type: "skill", category: "Growth Areas",
        options: [
            { text: "Machine learning & AI", value: "ml", category: "Data Scientist", weight: 3 },
            { text: "Full-stack web development", value: "fullstack", category: "Software Engineer", weight: 3 },
            { text: "Leadership & communication", value: "leadership", category: "Project Manager", weight: 3 },
            { text: "UI/UX research & design", value: "ux", category: "UX Designer", weight: 3 }
        ]
    },
    {
        id: 9, text: "How do you approach decision making?", type: "personality", category: "Decision Making",
        options: [
            { text: "Data-driven with analysis", value: "analytical", category: "Data Scientist", weight: 3 },
            { text: "Intuition with experience", value: "intuitive", category: "UX Designer", weight: 2 },
            { text: "Consensus through discussion", value: "consensus", category: "Project Manager", weight: 3 },
            { text: "Quick experimentation", value: "experimental", category: "Software Engineer", weight: 2 }
        ]
    },
    {
        id: 10, text: "What type of projects excite you the most?", type: "skill", category: "Project Preference",
        options: [
            { text: "Building apps and software", value: "apps", category: "Software Engineer", weight: 3 },
            { text: "Analyzing trends & predictions", value: "analysis", category: "Data Scientist", weight: 3 },
            { text: "Managing cross-functional teams", value: "management", category: "Project Manager", weight: 3 },
            { text: "Redesigning digital experiences", value: "redesign", category: "UX Designer", weight: 3 }
        ]
    },
    {
        id: 11, text: "How do you feel about working with hardware and infrastructure?", type: "skill", category: "Technical Focus",
        options: [
            { text: "I love configuring servers and networks", value: "infra", category: "DevOps Engineer", weight: 4 },
            { text: "I prefer working on the application layer", value: "app", category: "Software Engineer", weight: 2 },
            { text: "I enjoy high-level system architecture", value: "arch", category: "Systems Analyst", weight: 3 }
        ]
    },
    {
        id: 12, text: "Which of these interests you most in a digital product?", type: "personality", category: "Product Perspective",
        options: [
            { text: "How it's secured from hackers", value: "security", category: "Cyber Security", weight: 4 },
            { text: "How the data is processed", value: "data", category: "Data Scientist", weight: 3 },
            { text: "How it meets user needs", value: "user", category: "UX Designer", weight: 3 }
        ]
    },
    {
        id: 13, text: "How do you like to spend your free time?", type: "personality", category: "Interests",
        options: [
            { text: "Solving puzzles or coding projects", value: "puzzles", category: "Software Engineer", weight: 3 },
            { text: "Reading about business and trends", value: "business", category: "Project Manager", weight: 3 },
            { text: "Experimenting with creative arts", value: "creative", category: "UX Designer", weight: 3 },
            { text: "Building or fixing gadgets", value: "gadgets", category: "IT Consultant", weight: 3 }
        ]
    },
    {
        id: 14, text: "How comfortable are you with public speaking?", type: "skill", category: "Social",
        options: [
            { text: "Very comfortable, I enjoy leading", value: "high", category: "Project Manager", weight: 4 },
            { text: "I prefer small team discussions", value: "medium", category: "Software Engineer", weight: 2 },
            { text: "I'd rather let my work speak for itself", value: "low", category: "Data Scientist", weight: 2 }
        ]
    },
    {
        id: 15, text: "What is your stance on artificial intelligence?", type: "personality", category: "Technology",
        options: [
            { text: "It's the future and I want to build it", value: "ai", category: "AI Engineer", weight: 5 },
            { text: "It's a powerful tool for productivity", value: "tool", category: "Software Engineer", weight: 2 },
            { text: "I'm concerned about the ethics and data", value: "ethics", category: "Data Scientist", weight: 2 }
        ]
    },
    {
        id: 16, text: "Where do you prefer to run your code or store data?", type: "skill", category: "Architecture",
        options: [
            { text: "On the Cloud (AWS, Azure, GCP)", value: "cloud", category: "DevOps Engineer", weight: 4 },
            { text: "On local high-performance servers", value: "local", category: "Systems Analyst", weight: 3 },
            { text: "On edge devices or IoT", value: "edge", category: "Software Engineer", weight: 2 }
        ]
    },
    {
        id: 17, text: "What type of devices do you use most?", type: "personality", category: "Usage",
        options: [
            { text: "Mobile phones and tablets", value: "mobile", category: "Software Engineer", weight: 3 },
            { text: "Laptops and Desktops", value: "web", category: "Full Stack Developer", weight: 3 },
            { text: "Game consoles or VR", value: "gaming", category: "Game Developer", weight: 4 }
        ]
    },
    {
        id: 18, text: "How do you feel about working with visual aesthetics?", type: "personality", category: "Creative",
        options: [
            { text: "I care about every pixel", value: "high", category: "UX Designer", weight: 4 },
            { text: "I care about functionality first", value: "medium", category: "Software Engineer", weight: 2 },
            { text: "I'd rather work on logic and data", value: "low", category: "Data Scientist", weight: 3 }
        ]
    },
    {
        id: 19, text: "What's your ideal work-life setup?", type: "personality", category: "Lifestyle",
        options: [
            { text: "Fully Remote", value: "remote", category: "Software Engineer", weight: 3 },
            { text: "Hybrid / Flexible", value: "hybrid", category: "Project Manager", weight: 3 },
            { text: "In-office with a team", value: "office", category: "IT Consultant", weight: 3 }
        ]
    },
    {
        id: 20, text: "How do you approach large datasets?", type: "skill", category: "Data",
        options: [
            { text: "Applying complex algorithms", value: "algo", category: "Data Scientist", weight: 4 },
            { text: "Ensuring data integrity and security", value: "security", category: "Cyber Security", weight: 4 },
            { text: "Optimizing database queries", value: "db", category: "Software Engineer", weight: 3 }
        ]
    },
    {
        id: 21, text: "Which programming philosophy do you support?", type: "personality", category: "Philosophy",
        options: [
            { text: "Open Source and Community driven", value: "open", category: "Software Engineer", weight: 3 },
            { text: "Enterprise and Secure solutions", value: "enterprise", category: "Cyber Security", weight: 3 },
            { text: "Fast-to-market and lean startups", value: "lean", category: "AI Engineer", weight: 3 }
        ]
    },
    {
        id: 22, text: "Would you rather lead a team or build independently?", type: "personality", category: "Leadership",
        options: [
            { text: "Lead and coordinate others", value: "lead", category: "Project Manager", weight: 5 },
            { text: "Build deep technical features alone", value: "build", category: "Software Engineer", weight: 3 },
            { text: "Act as a technical bridge (Hybrid)", value: "bridge", category: "Systems Analyst", weight: 3 }
        ]
    }
];

const Assessment: React.FC = () => {
    const navigate = useNavigate();
    const [questions, setQuestions] = useState<Question[]>(fallbackQuestions.slice(0, 10));
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [studentName, setStudentName] = useState('');
    const [studentEmail, setStudentEmail] = useState('');
    const [showIntro, setShowIntro] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            if (!submitting && !showIntro) setSeconds(s => s + 1);
        }, 1000);
        return () => clearInterval(interval);
    }, [submitting, showIntro]);

    const formatTime = (totalSeconds: number) => {
        const mins = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    useEffect(() => {
        let isMounted = true;
        setSubmitting(true);
        fetch('/api/questions')
            .then(res => {
                if (!res.ok) throw new Error('API failed');
                return res.json();
            })
            .then(data => {
                if (isMounted && Array.isArray(data) && data.length > 0) {
                    setQuestions(data.slice(0, 10));
                }
            })
            .catch((err) => {
                console.warn('API fetch failed, using fallback questions:', err.message);
            })
            .finally(() => {
                if (isMounted) setSubmitting(false);
            });
        return () => { isMounted = false; };
    }, []);

    const handleSelect = (questionId: number, value: string) => {
        setAnswers({ ...answers, [questionId]: value });
    };

    const calculateResult = () => {
        const counts: Record<string, number> = {};
        Object.entries(answers).forEach(([qId, val]) => {
            const question = questions.find(q => q.id === parseInt(qId));
            const option = question?.options.find(o => o.value === val);
            if (option?.category) {
                counts[option.category] = (counts[option.category] || 0) + (option.weight || 1);
            }
        });
        const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
        return sorted[0] ? sorted[0][0] : "Software Engineer";
    };

    const nextStep = async () => {
        if (currentStep < questions.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            setSubmitting(true);
            const recommendation = calculateResult();
            try {
                const result = await fetch('/api/results', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ studentName, studentEmail, answers, recommendation })
                });
                const data = await result.json();
                navigate('/results', { state: { recommendation, careerDetails: data.careerDetails, resultId: data.id } });
            } catch {
                navigate('/results', { state: { recommendation } });
            }
        }
    };

    const prevStep = () => {
        if (currentStep > 0) setCurrentStep(currentStep - 1);
        else setShowIntro(true);
    };

    if (showIntro) {
        return (
            <div className="container">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
                    <div className="animate-fade-in-up" style={{ width: '100%', maxWidth: '560px' }}>
                        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                            <div style={{ width: '72px', height: '72px', borderRadius: '1.25rem', background: 'linear-gradient(135deg, #6366f1, #c084fc)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                                <Brain size={32} color="white" />
                            </div>
                            <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Career Assessment</h1>
                            <p style={{ color: 'var(--text-muted)' }}>Check your path with {questions.length} deep-dive questions.</p>
                        </div>
                        <div className="glass-card-static" style={{ marginBottom: '1.5rem' }}>
                            <div className="input-group">
                                <label>Your Name</label>
                                <input type="text" className="input" placeholder="Full Name" value={studentName} onChange={(e) => setStudentName(e.target.value)} />
                            </div>
                        </div>
                        <button onClick={() => setShowIntro(false)} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Start <ArrowRight size={18} /></button>
                    </div>
                </div>
            </div>
        );
    }

    const q = questions[currentStep];
    const progress = ((currentStep + 1) / questions.length) * 100;

    return (
        <div className="container">
            <div style={{ maxWidth: '720px', margin: '3rem auto' }}>
                <div style={{ marginBottom: '2.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Question {currentStep + 1} of {questions.length}</span>
                        <span style={{ color: 'var(--primary)', fontWeight: '600' }}>{Math.round(progress)}%</span>
                    </div>
                    <div className="progress-bar"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
                </div>

                <div className="glass-card-static animate-slide-in">
                    <span style={{ color: 'var(--text-dim)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                        <Clock size={16} /> {formatTime(seconds)} | {q.type === 'personality' ? '🧠 Personality' : '⚡ Skills'} · {q.category}
                    </span>
                    <h2 style={{ marginBottom: '2.5rem' }}>{q.text}</h2>
                    <div style={{ display: 'grid', gap: '0.875rem' }}>
                        {q.options.map((option) => (
                            <button key={option.value} onClick={() => handleSelect(q.id, option.value)} className={`option-card ${answers[q.id] === option.value ? 'selected' : ''}`}>
                                <div className="option-radio"><div className="option-radio-inner" /></div> {option.text}
                            </button>
                        ))}
                    </div>
                    <div style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'space-between' }}>
                        <button onClick={prevStep} className="btn btn-outline"><ArrowLeft size={18} /> Back</button>
                        <button onClick={nextStep} disabled={!answers[q.id] || submitting} className="btn btn-primary">
                            {submitting ? 'Processing...' : currentStep === questions.length - 1 ? 'See Results' : 'Next'} <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Assessment;
