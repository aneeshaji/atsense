import { Link, useNavigate } from 'react-router-dom';
import {
    Activity, ArrowRight, ArrowUpRight, Briefcase, Check, CheckCircle2,
    ChevronDown, Clock, Copy, Cpu, FileCheck2, FileText, Globe, Linkedin,
    MessageSquare, RefreshCw, ShieldCheck, Sparkles, Target, Upload, Zap
} from 'lucide-react';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import SEO from '../components/SEO';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { trackEvent, ANALYTICS_EVENTS } from '../services/analytics';
import ExitIntentPopup from '../components/ExitIntentPopup';
import { estimateReadMinutes, formatBlogDate, getBlogCoverImage, getFallbackBlogImage } from '../utils/blogUtils';

const Reveal = ({
    children,
    delay = 0,
    className = '',
}: {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}) => {
    const [visible, setVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(el);
                }
            },
            { threshold: 0.1 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={`transition-all duration-700 ease-out transform ${
                visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-7 scale-[0.98]'
            } ${className}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
};

const CountUp = ({ end, suffix = '', prefix = '', decimals = 0 }: { end: number; suffix?: string; prefix?: string; decimals?: number }) => {
    const [val, setVal] = useState(0);
    const [started, setStarted] = useState(false);
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started) {
                    setStarted(true);
                    const start = performance.now();
                    const dur = 1500;
                    const step = (now: number) => {
                        const p = Math.min(1, (now - start) / dur);
                        const eased = 1 - Math.pow(1 - p, 3);
                        setVal(eased * end);
                        if (p < 1) requestAnimationFrame(step);
                    };
                    requestAnimationFrame(step);
                    observer.unobserve(el);
                }
            },
            { threshold: 0.3 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [end, started]);

    const display = decimals > 0 ? val.toFixed(decimals) : Math.floor(val).toLocaleString();
    return <span ref={ref}>{prefix}{display}{suffix}</span>;
};

const AnimatedHeroShowcase = () => {
    const [tab, setTab] = useState<'scan' | 'keywords' | 'rewrite'>('scan');
    const [userInteracted, setUserInteracted] = useState(false);

    useEffect(() => {
        if (userInteracted) return;
        const order: ('scan' | 'keywords' | 'rewrite')[] = ['scan', 'keywords', 'rewrite'];
        const timer = setInterval(() => {
            setTab((prev) => order[(order.indexOf(prev) + 1) % order.length]);
        }, 4800);
        return () => clearInterval(timer);
    }, [userInteracted]);

    const handleTabClick = (next: 'scan' | 'keywords' | 'rewrite') => {
        setUserInteracted(true);
        setTab(next);
    };

    return (
        <div className="relative mx-auto w-full select-none">
            {/* Multi-layered Aurora Aura */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/35 via-cyan-400/25 to-violet-500/35 rounded-[2.2rem] blur-3xl animate-aura pointer-events-none" />

            {/* Floating Top-Right Verification Chip */}
            <div className="hidden sm:flex absolute -top-5 -right-3 z-30 items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-emerald-400/30 text-white text-xs font-bold shadow-[0_12px_30px_rgba(0,0,0,0.4)] animate-float">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <ShieldCheck size={15} className="text-emerald-400" />
                <span>Workday &amp; Naukri Verified</span>
            </div>

            {/* Floating Bottom-Left Speed Chip */}
            <div className="hidden sm:flex absolute -bottom-5 -left-4 z-30 items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white text-xs font-extrabold shadow-[0_12px_30px_rgba(79,70,229,0.45)] animate-float-slow">
                <Zap size={14} className="text-yellow-300 fill-yellow-300" />
                <span>3.4x More Interview Calls</span>
            </div>

            {/* Main Translucent Glass Card */}
            <div className="relative rounded-3xl glass-card-dark border border-white/15 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.65)] overflow-hidden">
                {/* Interactive Switcher Header */}
                <div className="px-5 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 bg-white/[0.03]">
                    <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                        <Activity size={14} className="text-cyan-400 animate-pulse" />
                        <span className="font-mono text-[11px]">ATSense AI Engine</span>
                    </div>

                    <div className="flex items-center gap-1 bg-slate-950/80 p-1 rounded-xl border border-white/10 text-[11px] font-bold">
                        {[
                            { id: 'scan', label: 'Live Scan' },
                            { id: 'keywords', label: 'Keywords' },
                            { id: 'rewrite', label: 'STAR AI' },
                        ].map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => handleTabClick(item.id as 'scan' | 'keywords' | 'rewrite')}
                                className={`px-3 py-1 rounded-lg transition-all ${
                                    tab === item.id
                                        ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-md'
                                        : 'text-slate-400 hover:text-white'
                                }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Animated Content Body */}
                <div className="p-5 sm:p-6 min-h-[360px] flex flex-col justify-between">
                    {tab === 'scan' && (
                        <div className="space-y-5 animate-fade-in-up" style={{ animationDuration: '0.35s' }}>
                            {/* Score Gauge + Header */}
                            <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
                                <div className="flex items-center gap-4">
                                    <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                                        <svg className="w-16 h-16 -rotate-90" viewBox="0 0 68 68">
                                            <circle cx="34" cy="34" r="30" stroke="rgba(255,255,255,0.08)" strokeWidth="6" fill="none" />
                                            <circle
                                                cx="34"
                                                cy="34"
                                                r="30"
                                                stroke="url(#heroScoreGrad)"
                                                strokeWidth="6"
                                                strokeDasharray="188.5"
                                                strokeLinecap="round"
                                                fill="none"
                                                className="animate-score-ring"
                                            />
                                            <defs>
                                                <linearGradient id="heroScoreGrad" x1="0" y1="0" x2="1" y2="1">
                                                    <stop offset="0%" stopColor="#34D399" />
                                                    <stop offset="100%" stopColor="#38BDF8" />
                                                </linearGradient>
                                            </defs>
                                        </svg>
                                        <span className="absolute text-lg font-black text-white tabular-nums">96%</span>
                                    </div>
                                    <div>
                                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 rounded-full">
                                            <Sparkles size={10} /> Top 3% Candidate Match
                                        </span>
                                        <h3 className="text-base font-bold text-white mt-1">Senior Software Engineer</h3>
                                        <p className="text-xs text-slate-400">Zero layout traps · 16/16 core skills synced</p>
                                    </div>
                                </div>
                            </div>

                            {/* Live Laser-Scanned Mini Resume Document */}
                            <div className="relative rounded-2xl bg-slate-950/75 border border-white/10 p-4 overflow-hidden">
                                <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_18px_3px_rgba(34,211,238,0.6)] animate-scanline pointer-events-none z-20" />

                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <div className="text-xs font-bold text-white">ARJUN MENON</div>
                                            <div className="text-[11px] text-cyan-300">Full-Stack Engineer · React, Node.js, AWS</div>
                                        </div>
                                        <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/15 px-2 py-0.5 rounded border border-emerald-400/25">
                                            SINGLE-COLUMN ✓
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                                        <div className="p-2.5 rounded-xl bg-white/[0.04] border border-emerald-400/25 text-[11px] text-slate-200 flex items-start gap-2">
                                            <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                                            <span>Quantified metric verified: <strong className="text-emerald-300">-42% p95 latency</strong></span>
                                        </div>
                                        <div className="p-2.5 rounded-xl bg-white/[0.04] border border-cyan-400/25 text-[11px] text-slate-200 flex items-start gap-2">
                                            <CheckCircle2 size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                                            <span>Standard headings parsed cleanly across Workday</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {tab === 'keywords' && (
                        <div className="space-y-4 animate-fade-in-up" style={{ animationDuration: '0.35s' }}>
                            <div className="flex items-center justify-between pb-3 border-b border-white/10">
                                <div>
                                    <h3 className="text-sm font-bold text-white">Real-Time Keyword Extraction</h3>
                                    <p className="text-xs text-slate-400">Matched against target job description</p>
                                </div>
                                <span className="text-xs font-mono text-cyan-300 bg-cyan-500/15 px-2.5 py-1 rounded-full border border-cyan-400/30">
                                    16 / 16 Matched
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-2.5">
                                {[
                                    { skill: 'TypeScript & React', score: '100%' },
                                    { skill: 'Node.js & Laravel', score: '100%' },
                                    { skill: 'System Design', score: '96%' },
                                    { skill: 'AWS & Docker CI/CD', score: '95%' },
                                    { skill: 'SQL Optimization', score: '94%' },
                                    { skill: 'Agile Leadership', score: '92%' },
                                ].map((k, idx) => (
                                    <div
                                        key={k.skill}
                                        className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between hover:border-cyan-400/40 transition-colors"
                                        style={{ animationDelay: `${idx * 60}ms` }}
                                    >
                                        <span className="text-xs font-medium text-slate-200 flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                            {k.skill}
                                        </span>
                                        <span className="text-[10px] font-mono font-bold text-emerald-300">{k.score}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="p-3 rounded-xl bg-indigo-500/15 border border-indigo-400/30 text-xs text-indigo-200">
                                Every critical competency from the job post appears in your top 2 roles.
                            </div>
                        </div>
                    )}

                    {tab === 'rewrite' && (
                        <div className="space-y-4 animate-fade-in-up" style={{ animationDuration: '0.35s' }}>
                            <div className="flex items-center justify-between pb-3 border-b border-white/10">
                                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                                    <Sparkles size={15} className="text-amber-400" /> AI STAR Bullet Enhancer
                                </h3>
                                <span className="text-xs font-mono font-bold text-emerald-300 bg-emerald-500/15 px-2.5 py-1 rounded-full border border-emerald-400/30">
                                    41 ➔ 98
                                </span>
                            </div>

                            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-400/25">
                                <p className="text-[10px] font-bold uppercase tracking-wider text-rose-300 mb-1">Weak Generic Duty</p>
                                <p className="text-xs text-slate-300 line-through">
                                    &ldquo;Responsible for backend APIs and fixing bugs for customers.&rdquo;
                                </p>
                            </div>

                            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-400/35 shadow-[0_0_25px_rgba(16,185,129,0.15)]">
                                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 mb-1.5">ATSense Optimized Result</p>
                                <p className="text-xs text-white leading-relaxed font-medium">
                                    &ldquo;Architected high-throughput REST APIs handling <strong className="text-emerald-300">1.8M monthly requests</strong> with Redis caching, slicing p95 latency by <strong className="text-cyan-300">42%</strong>.&rdquo;
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Bottom Interactive Bar */}
                    <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                        <span className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            100% Free · Zero Lockups
                        </span>
                        <Link to="/resume-grader" className="text-cyan-300 hover:text-cyan-200 font-bold inline-flex items-center gap-1 transition-colors">
                            Run Live Scan <ArrowRight size={13} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

const InteractiveDiffShowcase = () => {
    const [role, setRole] = useState<'swe' | 'fresher' | 'pm' | 'mkt'>('swe');

    const presets = {
        swe: {
            label: 'Software Engineer',
            weak: 'Worked on React frontend and backend APIs and fixed bugs reported by QA.',
            weakScore: 38,
            strong: 'Engineered modular React + TypeScript micro-frontends and Node.js APIs serving 1.4M users, slashing load time by 46% and cutting QA regressions by 64%.',
            strongScore: 98,
            tags: ['Engineered', '1.4M users', '-46% latency', '-64% bugs'],
        },
        fresher: {
            label: 'Fresher / Intern',
            weak: 'Built a college e-commerce web project using HTML, CSS, JavaScript, and MySQL.',
            weakScore: 34,
            strong: 'Developed a full-stack e-commerce platform (React, Node.js, MySQL) with JWT authentication and Stripe checkout, achieving a 96 Lighthouse score across 500+ test products.',
            strongScore: 95,
            tags: ['Full-Stack', 'JWT Auth', '96 Lighthouse', '500+ SKUs'],
        },
        pm: {
            label: 'Product Manager',
            weak: 'Managed product backlog and ran sprint meetings with design and tech teams.',
            weakScore: 41,
            strong: 'Spearheaded checkout funnel redesign across 4 cross-functional squads, lifting mobile conversion by 28% and growing quarterly retention by 19%.',
            strongScore: 97,
            tags: ['Spearheaded', '4 Squads', '+28% conversion', '+19% retention'],
        },
        mkt: {
            label: 'Growth Lead',
            weak: 'Created social media campaigns and sent weekly newsletters to users.',
            weakScore: 36,
            strong: 'Scaled multi-channel organic SEO and lifecycle drip campaigns generating 45,000+ qualified leads while reducing customer acquisition cost by 31%.',
            strongScore: 96,
            tags: ['45K+ Leads', '-31% CAC', 'Lifecycle Drip'],
        },
    };

    const cur = presets[role];

    return (
        <div className="rounded-[2rem] bg-slate-950 text-white p-6 sm:p-10 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute -right-24 -top-24 w-72 h-72 bg-indigo-600/20 rounded-full blur-3xl animate-aura pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
                <div>
                    <span className="inline-flex items-center gap-1.5 text-cyan-300 text-xs font-extrabold uppercase tracking-widest mb-2">
                        <Sparkles size={13} /> Interactive AI Transformation
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                        Watch Weak Bullets Morph Into High-Scoring Offers
                    </h2>
                </div>

                <div className="flex flex-wrap gap-1.5 bg-white/[0.05] p-1.5 rounded-2xl border border-white/10">
                    {(['swe', 'fresher', 'pm', 'mkt'] as const).map((k) => (
                        <button
                            key={k}
                            type="button"
                            onClick={() => setRole(k)}
                            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                                role === k
                                    ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-lg'
                                    : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            {presets[k].label}
                        </button>
                    ))}
                </div>
            </div>

            <div key={role} className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 animate-fade-in-up" style={{ animationDuration: '0.35s' }}>
                <div className="p-6 rounded-2xl bg-rose-500/10 border border-rose-400/25 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-extrabold uppercase tracking-wider text-rose-300">Before · Gets Filtered Out</span>
                            <span className="font-mono text-xs font-bold text-rose-300 bg-rose-500/20 px-2.5 py-1 rounded-lg">
                                {cur.weakScore}/100
                            </span>
                        </div>
                        <p className="text-sm sm:text-base text-slate-300 italic leading-relaxed line-through">
                            &ldquo;{cur.weak}&rdquo;
                        </p>
                    </div>
                    <p className="mt-5 text-xs text-rose-200/70">Missing quantified outcomes, action verbs, and ATS search terms.</p>
                </div>

                <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-500/15 to-emerald-500/15 border border-emerald-400/40 shadow-[0_0_35px_rgba(16,185,129,0.18)] flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                                <CheckCircle2 size={14} /> After · ATSense STAR Rewrite
                            </span>
                            <span className="font-mono text-xs font-bold text-emerald-300 bg-emerald-500/20 px-2.5 py-1 rounded-lg border border-emerald-400/30">
                                {cur.strongScore}/100
                            </span>
                        </div>
                        <p className="text-sm sm:text-base text-white font-medium leading-relaxed">
                            &ldquo;{cur.strong}&rdquo;
                        </p>
                        <div className="flex flex-wrap gap-2 mt-4">
                            {cur.tags.map((tag) => (
                                <span key={tag} className="text-[11px] font-mono font-semibold text-cyan-200 bg-white/10 border border-white/15 px-2.5 py-1 rounded-lg">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
    const [open, setOpen] = useState(false);

    return (
        <div className="rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 transition-all overflow-hidden shadow-xs">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 hover:text-indigo-600 transition-colors"
                aria-expanded={open}
            >
                <span className="text-sm sm:text-base">{question}</span>
                <ChevronDown size={18} className={`text-slate-400 shrink-0 transition-transform duration-300 ${open ? 'rotate-180 text-indigo-600' : ''}`} />
            </button>
            {open && (
                <div className="px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100 animate-fade-in-up" style={{ animationDuration: '0.2s' }}>
                    {answer}
                </div>
            )}
        </div>
    );
};

const Landing = () => {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [importing, setImporting] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const [recentPosts, setRecentPosts] = useState<any[]>([]);
    const [targetRoleIdx, setTargetRoleIdx] = useState(0);
    const [copiedDomain, setCopiedDomain] = useState(false);

    const handleCopyDomain = async () => {
        try {
            await navigator.clipboard.writeText('https://atsense.in');
            setCopiedDomain(true);
            showToast('Copied https://atsense.in — press Ctrl+D (Cmd+D) to bookmark!', 'success');
            setTimeout(() => setCopiedDomain(false), 2500);
        } catch {
            showToast('Visit & bookmark https://atsense.in', 'info');
        }
    };

    const cyclingRoles = ['Software Engineers', 'Freshers & Interns', 'Product Managers', 'Data & Cloud Roles'];

    useEffect(() => {
        const timer = setInterval(() => {
            setTargetRoleIdx((i) => (i + 1) % cyclingRoles.length);
        }, 2400);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        api.get('/posts')
            .then((res) => {
                if (Array.isArray(res.data)) setRecentPosts(res.data.slice(0, 3));
            })
            .catch(() => {});
    }, []);

    const doUpload = useCallback(async (file: File) => {
        const formData = new FormData();
        formData.append('resume', file);
        setImporting(true);
        try {
            const res = await api.post('/import', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                timeout: 120000,
            });
            const resumeData = res.data.resume || res.data;
            localStorage.setItem('atsense_current_resume', JSON.stringify(resumeData));
            trackEvent(ANALYTICS_EVENTS.CONVERSION.RESUME_UPLOAD, 'Conversion', file.name);
            showToast('Resume imported and parsed successfully!', 'success');
            navigate('/builder');
        } catch (err: any) {
            showToast(err.response?.data?.message || 'Failed to import resume. Starting with fresh template.', 'error');
            navigate('/builder');
        } finally {
            setImporting(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    }, [navigate, showToast]);

    const handleUploadProcess = async (file: File) => {
        const allowedTypes = [
            'application/pdf',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/msword',
        ];
        if (!allowedTypes.includes(file.type) && !file.name.endsWith('.pdf') && !file.name.endsWith('.docx')) {
            showToast('Please upload a PDF or DOCX file.', 'error');
            return;
        }
        await doUpload(file);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) handleUploadProcess(file);
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
        else if (e.type === 'dragleave') setDragActive(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files?.[0]) handleUploadProcess(e.dataTransfer.files[0]);
    };

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
            {
                '@type': 'Question',
                name: 'Is ATSense completely free and unlocked?',
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes. Every AI tool—ATS Resume Grader, Resume Builder, Job Matcher, Cover Letter Generator, LinkedIn Optimizer, and Interview Simulator—is 100% unlocked and free with no credit cards or paywalls.',
                },
            },
            {
                '@type': 'Question',
                name: 'How does the ATS Resume Checker test my file?',
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Our engine evaluates your PDF or DOCX using the same parsing rules used by Workday, Naukri, Greenhouse, and Taleo, scoring formatting, section headings, keyword alignment, and measurable impact.',
                },
            },
            {
                '@type': 'Question',
                name: 'Why do Canva or two-column resumes fail ATS checks?',
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Many enterprise parsers scan text strictly left-to-right. Multi-column layouts, tables, and skill bars frequently scramble job titles and dates, lowering your recruiter rank.',
                },
            },
            {
                '@type': 'Question',
                name: 'Can I customize my resume for multiple job postings?',
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes. Paste any target job description into Smart Job Matcher to uncover missing keywords in seconds and update your bullets directly in the studio.',
                },
            },
        ],
    };

    const companies = ['Google', 'Amazon', 'Microsoft', 'Zoho', 'TCS', 'Infosys', 'Stripe', 'Atlassian', 'Swiggy', 'Razorpay'];

    return (
        <>
            <ExitIntentPopup />
            <main id="main-content" className="font-sans bg-white text-slate-900 overflow-hidden" onDragEnter={handleDrag}>
                <SEO
                    title="ATSense — AI Resume Builder, ATS Checker & Career Toolkit"
                    description="Beat Naukri, Workday, and Greenhouse ATS filters with our 100% free AI career suite: ATS Grader, Resume Studio, Job Matcher, Cover Letter AI, LinkedIn Optimizer, and Interview Prep."
                    keywords="ats resume checker, free cv maker, resume builder india, pass applicant tracking systems, ai cover letter"
                    schemas={[faqSchema]}
                />

                {dragActive && (
                    <div
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex flex-col items-center justify-center border-4 border-dashed border-cyan-400 p-8"
                    >
                        <Upload size={56} className="text-cyan-300 animate-bounce mb-4" />
                        <h3 className="text-3xl font-black text-white mb-2">Drop Your Resume Anywhere</h3>
                        <p className="text-slate-300">We&apos;ll extract every section cleanly in seconds.</p>
                    </div>
                )}

                {/* ANIMATED AURORA HERO */}
                <section className="relative bg-[#060919] text-white pt-12 pb-16 sm:pt-16 sm:pb-24 overflow-hidden w-full">
                    {/* Moving Tech Dot Grid & Glowing Aurora Blobs */}
                    <div className="absolute inset-0 tech-grid-dark opacity-70 pointer-events-none" />
                    <div className="absolute -top-32 -left-24 w-[520px] h-[520px] bg-indigo-600/30 rounded-full blur-[140px] animate-aura pointer-events-none" />
                    <div className="absolute top-1/3 -right-24 w-[480px] h-[480px] bg-cyan-500/20 rounded-full blur-[140px] animate-float-slow pointer-events-none" />
                    <div className="absolute -bottom-32 left-1/3 w-[420px] h-[420px] bg-violet-600/25 rounded-full blur-[130px] animate-float pointer-events-none" />

                    <div className="max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
                            {/* Hero Left */}
                            <div className="lg:col-span-6 space-y-6 text-center lg:text-left animate-fade-in-up">
                                <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 px-2 py-1.5 pr-4 rounded-full glass-pill text-xs font-bold text-cyan-200 border border-emerald-400/25 shadow-[0_0_25px_rgba(16,185,129,0.12)]">
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-black tracking-tight shadow-sm">
                                        <span className="flex h-2 w-2 relative">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-950 opacity-60" />
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-slate-950" />
                                        </span>
                                        <span>atsense.in</span>
                                    </span>
                                    <span className="text-slate-200">New Official Home &middot; All 6 AI Tools Free</span>
                                </div>

                                <h1 className="text-4xl sm:text-5xl lg:text-[3.65rem] font-black tracking-tight leading-[1.06]">
                                    Beat Hiring Bots.{' '}
                                    <span className="gradient-text-animated block sm:inline">
                                        Get Hired 3x Faster.
                                    </span>
                                </h1>

                                <div className="text-sm sm:text-base text-indigo-200/90 font-semibold flex flex-wrap items-center justify-center lg:justify-start gap-2">
                                    <span className="text-slate-400">Built for</span>
                                    <span
                                        key={targetRoleIdx}
                                        className="px-3 py-1 rounded-lg bg-indigo-500/20 border border-indigo-400/30 text-cyan-300 font-bold animate-scale-in"
                                    >
                                        {cyclingRoles[targetRoleIdx]}
                                    </span>
                                </div>

                                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
                                    Scan your PDF against Naukri, Workday &amp; Greenhouse algorithms, match missing job keywords, and upgrade weak bullets with AI—completely free.
                                </p>

                                {/* Glass Upload & Studio Action Bar */}
                                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5">
                                    <button
                                        type="button"
                                        disabled={importing}
                                        onClick={() => fileInputRef.current?.click()}
                                        className="relative overflow-hidden px-7 py-4 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 text-white font-extrabold text-sm shadow-[0_12px_35px_rgba(99,102,241,0.45)] hover:shadow-[0_16px_45px_rgba(56,189,248,0.5)] hover:-translate-y-0.5 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                                    >
                                        <span className="absolute inset-0 w-1/3 bg-white/25 blur-sm animate-shine pointer-events-none" />
                                        {importing ? <RefreshCw size={17} className="animate-spin" /> : <Upload size={17} />}
                                        <span>{importing ? 'Analyzing Resume…' : 'Upload Resume Free'}</span>
                                    </button>

                                    <Link
                                        to="/builder"
                                        className="px-7 py-4 rounded-2xl bg-white/[0.07] hover:bg-white/[0.13] border border-white/15 text-white font-bold text-sm backdrop-blur-md transition-all inline-flex items-center justify-center gap-2 hover:-translate-y-0.5"
                                    >
                                        <span>Open Resume Studio</span>
                                        <ArrowRight size={16} />
                                    </Link>
                                </div>

                                <input
                                    type="file"
                                    id="resume-upload"
                                    ref={fileInputRef}
                                    className="hidden"
                                    accept=".pdf,.docx,.doc"
                                    aria-label="Choose resume file"
                                    onChange={handleFileChange}
                                />

                                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs text-slate-400 font-medium pt-1">
                                    <span className="inline-flex items-center gap-1.5 text-slate-300">
                                        <CheckCircle2 size={14} className="text-emerald-400" /> Instant PDF/DOCX import
                                    </span>
                                    <span className="inline-flex items-center gap-1.5 text-slate-300">
                                        <CheckCircle2 size={14} className="text-emerald-400" /> Zero paywalls
                                    </span>
                                    <Link to="/resume-grader" className="text-cyan-300 hover:text-cyan-200 font-bold inline-flex items-center gap-1">
                                        Check Score Direct <ArrowUpRight size={13} />
                                    </Link>
                                </div>
                            </div>

                            {/* Hero Right */}
                            <div className="lg:col-span-6 animate-slide-in-right">
                                <AnimatedHeroShowcase />
                            </div>
                        </div>
                    </div>

                    {/* Smooth Curved Bottom Edge */}
                    <div className="absolute bottom-0 inset-x-0 h-10 bg-gradient-to-t from-white to-transparent pointer-events-none" />
                </section>

                {/* ANIMATED STATS + FULL-BLEED INFINITE MARQUEE */}
                <section className="py-10 bg-white border-b border-slate-100 w-full">
                    <div className="max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:divide-x divide-slate-100 mb-10">
                            <div>
                                <div className="text-3xl sm:text-4xl font-black text-indigo-600 tabular-nums">
                                    <CountUp end={45000} suffix="+" />
                                </div>
                                <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-1">Resumes Audited</p>
                            </div>
                            <div>
                                <div className="text-3xl sm:text-4xl font-black text-emerald-600 tabular-nums">
                                    <CountUp end={98.2} decimals={1} suffix="%" />
                                </div>
                                <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-1">ATS Pass Rate</p>
                            </div>
                            <div>
                                <div className="text-3xl sm:text-4xl font-black text-violet-600 tabular-nums">
                                    <CountUp end={3.4} decimals={1} suffix="x" />
                                </div>
                                <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-1">More Interview Calls</p>
                            </div>
                            <div>
                                <div className="text-3xl sm:text-4xl font-black text-cyan-600 tabular-nums">
                                    &lt; <CountUp end={15} suffix="s" />
                                </div>
                                <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-1">Full Audit Speed</p>
                            </div>
                        </div>
                    </div>

                    {/* Full-Width Edge-to-Edge Infinite Logo Marquee */}
                    <div className="relative overflow-hidden pt-6 border-t border-slate-100 w-full">
                        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
                        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
                        <div className="animate-marquee items-center gap-16">
                            {[...companies, ...companies, ...companies].map((company, idx) => (
                                <span
                                    key={`${company}-${idx}`}
                                    className="text-slate-400 hover:text-indigo-600 font-black text-lg sm:text-xl tracking-tight transition-colors whitespace-nowrap"
                                >
                                    {company}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* NEW OFFICIAL DOMAIN LAUNCH SPOTLIGHT */}
                <section className="py-10 bg-white w-full">
                    <div className="max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
                        <Reveal>
                            <div className="relative rounded-3xl p-[1.5px] bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 shadow-[0_20px_50px_-15px_rgba(79,70,229,0.3)]">
                                <div className="relative overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[#080d24] text-white px-6 py-7 sm:px-10 sm:py-9">
                                    {/* Subtle Ambient Glows */}
                                    <div className="absolute -top-24 -left-16 w-72 h-72 bg-indigo-500/25 rounded-full blur-3xl pointer-events-none" />
                                    <div className="absolute -bottom-24 right-0 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
                                    <div className="absolute inset-0 tech-grid-dark opacity-45 pointer-events-none" />

                                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
                                        <div className="space-y-3 max-w-2xl">
                                            <div className="flex flex-wrap items-center gap-2.5">
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-[11px] font-black uppercase tracking-wider">
                                                    <Globe size={12} className="animate-spin" style={{ animationDuration: '9s' }} />
                                                    <span>Now Live on atsense.in</span>
                                                </span>
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-slate-300 text-[11px] font-semibold">
                                                    <span>atsense.online</span>
                                                    <ArrowRight size={11} className="text-cyan-400" />
                                                    <span className="text-white font-bold">atsense.in</span>
                                                </span>
                                            </div>

                                            <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                                                Welcome to Our Faster Official Home:{' '}
                                                <span className="gradient-text-animated">atsense.in</span>
                                            </h2>

                                            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                                                We&apos;ve upgraded to a cleaner, shorter domain with refreshed ATS templates and faster scoring—every free AI tool works right out of the box.
                                            </p>
                                        </div>

                                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                                            <button
                                                type="button"
                                                onClick={handleCopyDomain}
                                                className="px-5 py-3.5 rounded-2xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-white font-bold text-sm backdrop-blur-md transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                                            >
                                                {copiedDomain ? (
                                                    <>
                                                        <Check size={16} className="text-emerald-400" />
                                                        <span className="text-emerald-300">Copied atsense.in</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <Copy size={15} className="text-cyan-300" />
                                                        <span>Copy &amp; Bookmark URL</span>
                                                    </>
                                                )}
                                            </button>

                                            <Link
                                                to="/resume-grader"
                                                className="relative overflow-hidden px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400 text-slate-950 font-black text-sm shadow-[0_10px_30px_rgba(34,211,238,0.3)] hover:-translate-y-0.5 transition-all inline-flex items-center justify-center gap-2"
                                            >
                                                <span className="absolute inset-0 w-1/3 bg-white/35 blur-sm animate-shine pointer-events-none" />
                                                <Sparkles size={15} />
                                                <span>Try Free ATS Check</span>
                                                <ArrowRight size={15} />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* ANIMATED 6-TOOL BENTO STUDIO */}
                <section className="py-20 sm:py-24 bg-slate-50/70 relative w-full">
                    <div className="max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
                        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
                            <div>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-extrabold uppercase tracking-wider mb-3">
                                    <Cpu size={13} /> Complete AI Career Suite
                                </span>
                                <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
                                    Six Powerful AI Tools. All 100% Free.
                                </h2>
                            </div>
                            <Link
                                to="/templates"
                                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-indigo-600 hover:text-indigo-700 shrink-0"
                            >
                                Browse ATS Templates <ArrowRight size={16} />
                            </Link>
                        </Reveal>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
                            {[
                                {
                                    to: '/resume-grader',
                                    span: 'lg:col-span-6',
                                    title: 'ATS Resume Grader',
                                    desc: 'Instant 100-point diagnostic score checking Workday/Naukri parsing, hidden table traps, and keyword strength.',
                                    badge: 'Most Popular',
                                    gradient: 'from-indigo-500 to-cyan-500',
                                    icon: <Target size={22} className="text-white" />,
                                },
                                {
                                    to: '/builder',
                                    span: 'lg:col-span-6',
                                    title: 'AI Resume Studio',
                                    desc: 'Import your CV in 3 seconds or build from clean single-column templates with live STAR bullet generation.',
                                    badge: 'Clean PDF Export',
                                    gradient: 'from-violet-600 to-indigo-600',
                                    icon: <FileCheck2 size={22} className="text-white" />,
                                },
                                {
                                    to: '/job-matcher',
                                    span: 'lg:col-span-3',
                                    title: 'Smart Job Matcher',
                                    desc: 'Compare your resume against any JD to find missing skills fast.',
                                    badge: 'JD Gap Check',
                                    gradient: 'from-sky-500 to-blue-600',
                                    icon: <Briefcase size={20} className="text-white" />,
                                },
                                {
                                    to: '/cover-letters',
                                    span: 'lg:col-span-3',
                                    title: 'Cover Letter AI',
                                    desc: 'Generate tailored 3-paragraph cover letters in seconds.',
                                    badge: 'Instant Copy',
                                    gradient: 'from-emerald-500 to-teal-600',
                                    icon: <FileText size={20} className="text-white" />,
                                },
                                {
                                    to: '/linkedin-optimizer',
                                    span: 'lg:col-span-3',
                                    title: 'LinkedIn Optimizer',
                                    desc: 'Craft recruiter-magnet headlines, About text & top keywords.',
                                    badge: '3x InMails',
                                    gradient: 'from-blue-600 to-indigo-600',
                                    icon: <Linkedin size={20} className="text-white" />,
                                },
                                {
                                    to: '/interview-prep',
                                    span: 'lg:col-span-3',
                                    title: 'Interview Simulator',
                                    desc: 'Practice tough Q&A with instant AI feedback & golden answers.',
                                    badge: 'Live Mock',
                                    gradient: 'from-purple-600 to-pink-600',
                                    icon: <MessageSquare size={20} className="text-white" />,
                                },
                            ].map((tool, i) => (
                                <Reveal key={tool.to} delay={i * 70} className={tool.span}>
                                    <Link
                                        to={tool.to}
                                        className="group relative h-full p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/80 hover:border-indigo-300 shadow-sm hover:shadow-[0_20px_45px_-12px_rgba(79,70,229,0.2)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                                    >
                                        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${tool.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                                        <div>
                                            <div className="flex items-center justify-between mb-5">
                                                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tool.gradient} flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                                                    {tool.icon}
                                                </div>
                                                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-700 transition-colors">
                                                    {tool.badge}
                                                </span>
                                            </div>
                                            <h3 className="text-lg sm:text-xl font-black text-slate-950 mb-2 group-hover:text-indigo-600 transition-colors">
                                                {tool.title}
                                            </h3>
                                            <p className="text-sm text-slate-600 leading-relaxed">{tool.desc}</p>
                                        </div>
                                        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold text-indigo-600">
                                            <span>Open Free Tool</span>
                                            <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
                                        </div>
                                    </Link>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>

                {/* INTERACTIVE STAR BULLET MORPH */}
                <section className="py-20 bg-white w-full">
                    <div className="max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
                        <Reveal>
                            <InteractiveDiffShowcase />
                        </Reveal>
                    </div>
                </section>

                {/* CANDIDATE STORIES + LATEST BLOG GUIDES */}
                <section className="py-20 bg-slate-50/70 border-t border-slate-100 w-full">
                    <div className="max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 space-y-20">
                        <div>
                            <Reveal className="text-center max-w-2xl mx-auto mb-12">
                                <span className="text-indigo-600 font-extrabold text-xs uppercase tracking-widest">Real Outcomes</span>
                                <h2 className="text-3xl sm:text-4xl font-black text-slate-950 mt-2 tracking-tight">
                                    From Silent Inboxes to Offer Letters
                                </h2>
                            </Reveal>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {[
                                    {
                                        quote: 'Applied to 60+ backend roles on Naukri with barely any replies. Fixing missing system keywords lifted my callbacks inside two weeks.',
                                        name: 'Arjun Menon',
                                        meta: 'Senior Backend Engineer · Bengaluru',
                                        badge: 'Hired at Amazon · 96% ATS',
                                    },
                                    {
                                        quote: 'Turned plain internship tasks into quantified bullets and used the Interview Simulator to rehearse every behavioral round cleanly.',
                                        name: 'Priya Nair',
                                        meta: 'Product Analyst · Kochi',
                                        badge: '3 Offers · Zoho Hire',
                                    },
                                    {
                                        quote: 'My two-column Canva CV looked clean to me but failed Workday extraction. Switching to an ATSense layout got recruiter replies immediately.',
                                        name: 'David Adebayo',
                                        meta: 'Fullstack Developer · Remote',
                                        badge: 'Hired at Stripe',
                                    },
                                ].map((t, i) => (
                                    <Reveal key={t.name} delay={i * 100}>
                                        <div className="p-7 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col justify-between">
                                            <p className="text-sm text-slate-700 leading-relaxed italic mb-6">
                                                &ldquo;{t.quote}&rdquo;
                                            </p>
                                            <div className="pt-4 border-t border-slate-100">
                                                <div className="font-black text-slate-950">{t.name}</div>
                                                <div className="text-xs text-slate-500 mt-0.5">{t.meta}</div>
                                                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                                                    <Check size={12} /> {t.badge}
                                                </span>
                                            </div>
                                        </div>
                                    </Reveal>
                                ))}
                            </div>
                        </div>

                        {recentPosts.length > 0 && (
                            <div className="pt-16 border-t border-slate-200/70">
                                <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                                    <div>
                                        <span className="text-indigo-600 font-extrabold text-xs uppercase tracking-widest">2026 Playbook</span>
                                        <h2 className="text-3xl font-black text-slate-950 mt-2 tracking-tight">
                                            Latest ATS &amp; Job Search Guides
                                        </h2>
                                    </div>
                                    <Link to="/blogs" className="text-sm font-extrabold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1">
                                        Read All Guides <ArrowRight size={15} />
                                    </Link>
                                </Reveal>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                                    {recentPosts.map((post, idx) => (
                                        <Reveal key={post.id || post.slug} delay={idx * 90}>
                                            <Link
                                                to={`/blogs/${post.slug || post.id}`}
                                                className="group rounded-3xl border border-slate-200/80 bg-white overflow-hidden shadow-sm hover:shadow-xl hover:border-indigo-300 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
                                            >
                                                <div className="h-44 overflow-hidden bg-slate-100 relative">
                                                    <img
                                                        src={getBlogCoverImage(post, idx)}
                                                        alt={post.title}
                                                        loading="lazy"
                                                        onError={(e) => {
                                                            const img = e.currentTarget;
                                                            if (img.dataset.fallbackApplied) return;
                                                            img.dataset.fallbackApplied = '1';
                                                            img.src = getFallbackBlogImage(idx, post.category);
                                                        }}
                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                    />
                                                    <span className="absolute top-3.5 left-3.5 bg-white/95 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-slate-800 shadow-sm">
                                                        {post.category || 'ATS Tips'}
                                                    </span>
                                                </div>
                                                <div className="p-6 flex flex-col flex-1">
                                                    <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                                                        <span>{formatBlogDate(post.created_at)}</span>
                                                        <span>·</span>
                                                        <span className="inline-flex items-center gap-1"><Clock size={11} /> {estimateReadMinutes(post.content)} min</span>
                                                    </div>
                                                    <h3 className="text-base sm:text-lg font-black text-slate-950 group-hover:text-indigo-600 transition-colors line-clamp-2 mb-2">
                                                        {post.title}
                                                    </h3>
                                                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 flex-1">{post.excerpt}</p>
                                                </div>
                                            </Link>
                                        </Reveal>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </section>

                {/* FAQ ACCORDION (Full-Width 2-Column) */}
                <section className="py-20 bg-white border-t border-slate-100 w-full">
                    <div className="max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                            <Reveal className="lg:col-span-4">
                                <span className="text-indigo-600 font-extrabold text-xs uppercase tracking-widest">FAQ</span>
                                <h2 className="text-3xl font-black text-slate-950 mt-2 tracking-tight">Frequently Asked Questions</h2>
                                <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                                    Everything you need to know about ATS compliance, parsing, and ATSense tools.
                                </p>
                            </Reveal>
                            <div className="lg:col-span-8 space-y-3">
                                {faqSchema.mainEntity.map((faq) => (
                                    <FAQItem key={faq.name} question={faq.name} answer={faq.acceptedAnswer.text} />
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* LUMINOUS ANIMATED FINAL CTA */}
                <section className="relative py-20 bg-[#060919] text-white overflow-hidden w-full">
                    <div className="absolute -left-24 top-0 w-96 h-96 bg-indigo-600/25 rounded-full blur-[130px] animate-aura pointer-events-none" />
                    <div className="absolute -right-24 bottom-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-[130px] animate-float-slow pointer-events-none" />
                    <div className="max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 text-center relative z-10 space-y-6">
                        <Reveal>
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-xs font-bold text-cyan-200 mb-4">
                                <Zap size={13} className="text-yellow-300" /> Free · Instant · All Tools Unlocked
                            </div>
                            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
                                Ready to Beat the Bots?
                            </h2>
                            <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto mt-3">
                                Scan your resume in 15 seconds or build a clean ATS-compliant CV from scratch—zero paywalls.
                            </p>
                            <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Link
                                    to="/resume-grader"
                                    className="relative overflow-hidden w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-extrabold text-sm shadow-xl shadow-indigo-900/50 hover:-translate-y-0.5 transition-all inline-flex items-center justify-center gap-2"
                                >
                                    <span className="absolute inset-0 w-1/3 bg-white/25 blur-sm animate-shine pointer-events-none" />
                                    <Target size={17} /> Check ATS Score Free
                                </Link>
                                <Link
                                    to="/builder"
                                    className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-sm transition-all inline-flex items-center justify-center gap-2"
                                >
                                    Open Studio <ArrowRight size={16} />
                                </Link>
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* Sticky Mobile Bottom CTA Bar */}
                <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-2.5 shadow-[0_-8px_24px_rgba(15,23,42,0.08)] flex items-center gap-2.5">
                    <Link
                        to="/resume-grader"
                        className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-extrabold text-xs text-center flex items-center justify-center gap-1.5"
                    >
                        <Target size={14} />
                        <span>Free ATS Score</span>
                    </Link>
                    <Link
                        to="/builder"
                        className="py-2.5 px-3.5 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center justify-center gap-1"
                    >
                        <span>Studio</span>
                        <ArrowRight size={13} />
                    </Link>
                </div>
            </main>
        </>
    );
};

export default Landing;
