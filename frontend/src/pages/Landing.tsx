import { Link, useNavigate } from 'react-router-dom';
import {
    ArrowRight, ArrowUpRight, Briefcase, Check, CheckCircle2,
    Clock, FileCheck2, FileText, Linkedin, MessageSquare,
    Plus, RefreshCw, Sparkles, Target, Upload, Zap
} from 'lucide-react';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import SEO from '../components/SEO';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { trackEvent, ANALYTICS_EVENTS } from '../services/analytics';
import ExitIntentPopup from '../components/ExitIntentPopup';
import { estimateReadMinutes, formatBlogDate, getBlogCoverImage, getFallbackBlogImage } from '../utils/blogUtils';

const HeroPreviewCard = () => {
    const [tab, setTab] = useState<'audit' | 'keywords' | 'rewrite'>('audit');

    return (
        <div className="relative">
            {/* Soft ambient radial wash behind card */}
            <div className="absolute -inset-6 bg-gradient-to-tr from-indigo-100/80 via-sky-50/60 to-violet-100/70 rounded-[2rem] blur-2xl pointer-events-none" />

            <div className="relative bg-white rounded-2xl border border-slate-200/90 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)] overflow-hidden">
                {/* Clean Top Bar */}
                <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between gap-3 bg-slate-50/60">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 truncate">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                        <span className="truncate">Arjun_Menon_SDE_2026.pdf</span>
                    </div>

                    <div className="flex items-center bg-slate-200/60 p-0.5 rounded-lg text-[11px] font-semibold shrink-0">
                        {[
                            { id: 'audit', label: 'ATS Audit' },
                            { id: 'keywords', label: 'Keywords' },
                            { id: 'rewrite', label: 'STAR Rewrite' },
                        ].map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => setTab(item.id as 'audit' | 'keywords' | 'rewrite')}
                                className={`px-2.5 py-1 rounded-md transition-all ${
                                    tab === item.id
                                        ? 'bg-white text-slate-900 shadow-xs'
                                        : 'text-slate-500 hover:text-slate-800'
                                }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Card Body */}
                <div className="p-6 min-h-[340px] flex flex-col justify-between">
                    {tab === 'audit' && (
                        <div className="space-y-5 animate-in fade-in duration-200">
                            <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-100">
                                <div className="flex items-center gap-4">
                                    {/* Circular Score Gauge */}
                                    <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                                        <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                                            <circle cx="32" cy="32" r="27" stroke="#F1F5F9" strokeWidth="6" fill="none" />
                                            <circle
                                                cx="32"
                                                cy="32"
                                                r="27"
                                                stroke="#4F46E5"
                                                strokeWidth="6"
                                                strokeDasharray="169.6"
                                                strokeDashoffset="10.2"
                                                strokeLinecap="round"
                                                fill="none"
                                            />
                                        </svg>
                                        <span className="absolute text-lg font-bold text-slate-900 tabular-nums">94</span>
                                    </div>
                                    <div>
                                        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md mb-1">
                                            <CheckCircle2 size={12} /> Shortlist Ready
                                        </div>
                                        <h3 className="text-base font-bold text-slate-900 tracking-tight">Strong ATS Match</h3>
                                        <p className="text-xs text-slate-500">Cleared Workday, Naukri &amp; Greenhouse checks</p>
                                    </div>
                                </div>
                            </div>

                            {/* Metric Breakdown */}
                            <div className="space-y-3">
                                {[
                                    { label: 'Single-Column Structure & Parsing', pct: 100, status: 'Passed' },
                                    { label: 'Job Description Keyword Match', pct: 92, status: '14 / 15 found' },
                                    { label: 'Quantified Impact & Action Verbs', pct: 90, status: 'Strong' },
                                ].map((row) => (
                                    <div key={row.label} className="space-y-1.5">
                                        <div className="flex justify-between text-xs">
                                            <span className="font-medium text-slate-700">{row.label}</span>
                                            <span className="font-semibold text-slate-900 tabular-nums">{row.status}</span>
                                        </div>
                                        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                                                style={{ width: `${row.pct}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="pt-2 grid grid-cols-2 gap-2.5 text-xs">
                                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                                    <p className="text-slate-400 font-medium">Table / Image Traps</p>
                                    <p className="font-bold text-slate-900 mt-0.5">0 detected</p>
                                </div>
                                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                                    <p className="text-slate-400 font-medium">Readability</p>
                                    <p className="font-bold text-emerald-700 mt-0.5">Optimal (5.8s scan)</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {tab === 'keywords' && (
                        <div className="space-y-4 animate-in fade-in duration-200">
                            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900">Extracted JD Skill Matrix</h3>
                                    <p className="text-xs text-slate-500">Comparing resume vs. Full-Stack Engineer JD</p>
                                </div>
                                <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md">
                                    14 / 15 Matched
                                </span>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {[
                                    { term: 'React.js', matched: true },
                                    { term: 'TypeScript', matched: true },
                                    { term: 'Node.js', matched: true },
                                    { term: 'PostgreSQL', matched: true },
                                    { term: 'REST APIs', matched: true },
                                    { term: 'Docker', matched: true },
                                    { term: 'AWS Lambda', matched: true },
                                    { term: 'CI/CD Pipelines', matched: true },
                                    { term: 'Redis Caching', matched: false },
                                ].map((k) => (
                                    <span
                                        key={k.term}
                                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                                            k.matched
                                                ? 'bg-emerald-50/70 text-emerald-800 border-emerald-200/80'
                                                : 'bg-amber-50 text-amber-800 border-amber-200'
                                        }`}
                                    >
                                        {k.matched ? <Check size={12} /> : <Plus size={12} />}
                                        {k.term}
                                    </span>
                                ))}
                            </div>

                            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 leading-relaxed">
                                <span className="font-semibold text-slate-900">1-Click Suggestion:</span> Add{' '}
                                <code className="px-1.5 py-0.5 bg-white border border-slate-200 rounded text-indigo-700 font-semibold">Redis Caching</code>{' '}
                                to your latest API experience bullet to reach a 98% keyword score.
                            </div>
                        </div>
                    )}

                    {tab === 'rewrite' && (
                        <div className="space-y-4 animate-in fade-in duration-200">
                            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                                <h3 className="text-sm font-bold text-slate-900">AI Impact Bullet Upgrade</h3>
                                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                                    Impact +54 pts
                                </span>
                            </div>

                            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">Before</p>
                                <p className="text-xs text-slate-500 line-through">
                                    &ldquo;Worked on backend APIs and fixed bugs for the web platform.&rdquo;
                                </p>
                            </div>

                            <div className="p-4 rounded-xl bg-indigo-50/40 border border-indigo-200/80">
                                <div className="flex items-center justify-between mb-1.5">
                                    <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 flex items-center gap-1">
                                        <Sparkles size={11} /> After STAR Optimization
                                    </p>
                                    <span className="text-[11px] font-semibold text-emerald-700">98 / 100</span>
                                </div>
                                <p className="text-xs sm:text-[13px] text-slate-800 font-medium leading-relaxed">
                                    &ldquo;Architected Node.js REST APIs with Redis caching serving 1.2M monthly requests, cutting p95 response latency by 42%.&rdquo;
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Bottom Card Footer */}
                    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                        <span className="text-slate-400 font-medium">Instant PDF &amp; DOCX parser</span>
                        <Link to="/resume-grader" className="font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1">
                            Scan your resume <ArrowRight size={13} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

const InteractiveDiffStudio = () => {
    const [role, setRole] = useState<'swe' | 'pm' | 'mkt'>('swe');

    const roles = {
        swe: {
            label: 'Software Engineer',
            weak: 'Helped build backend APIs and fixed production issues for the team.',
            weakScore: 39,
            strong: 'Engineered scalable Node.js & PostgreSQL microservices serving 1.4M monthly users, cutting API latency by 45% and eliminating 92% of timeout errors.',
            strongScore: 98,
            metrics: ['1.4M users', '-45% latency', '-92% timeouts'],
        },
        pm: {
            label: 'Product Manager',
            weak: 'Managed product roadmap and ran weekly sprint meetings with engineering.',
            weakScore: 42,
            strong: 'Led checkout funnel redesign across 4 cross-functional squads, lifting mobile conversion by 28% and unlocking measurable retention gains in Q3.',
            strongScore: 96,
            metrics: ['4 squads', '+28% conversion', 'End-to-end launch'],
        },
        mkt: {
            label: 'Growth & Marketing',
            weak: 'Created social media campaigns and sent newsletters to customers.',
            weakScore: 37,
            strong: 'Scaled multi-channel search and email acquisition funnels, generating 45,000+ qualified sign-ups while reducing blended CAC by 31%.',
            strongScore: 95,
            metrics: ['45K+ leads', '-31% CAC', 'Multi-channel'],
        },
    };

    const current = roles[role];

    return (
        <div className="rounded-3xl bg-white border border-slate-200/90 shadow-sm overflow-hidden">
            <div className="px-6 sm:px-8 py-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50">
                <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                        See how AI upgrades weak duty bullets
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500">Switch roles to compare an unoptimized draft vs. STAR impact phrasing.</p>
                </div>

                <div className="inline-flex bg-slate-200/60 p-1 rounded-xl self-start sm:self-auto">
                    {(['swe', 'pm', 'mkt'] as const).map((key) => (
                        <button
                            key={key}
                            type="button"
                            onClick={() => setRole(key)}
                            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                                role === key
                                    ? 'bg-white text-slate-900 shadow-xs'
                                    : 'text-slate-600 hover:text-slate-900'
                            }`}
                        >
                            {roles[key].label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
                <div className="p-6 sm:p-8 flex flex-col justify-between bg-slate-50/30">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Before · Generic Duty</span>
                            <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-md border border-rose-200/70 tabular-nums">
                                Score {current.weakScore}/100
                            </span>
                        </div>
                        <p className="text-base text-slate-500 leading-relaxed line-through decoration-slate-300">
                            &ldquo;{current.weak}&rdquo;
                        </p>
                    </div>
                    <p className="mt-6 text-xs text-slate-400">
                        Missing strong action verbs, domain stack terms, and measurable business outcomes.
                    </p>
                </div>

                <div className="p-6 sm:p-8 flex flex-col justify-between bg-white">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider flex items-center gap-1.5">
                                <Sparkles size={13} /> After · ATSense Rewrite
                            </span>
                            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200/70 tabular-nums">
                                Score {current.strongScore}/100
                            </span>
                        </div>
                        <p className="text-base text-slate-900 font-medium leading-relaxed">
                            &ldquo;{current.strong}&rdquo;
                        </p>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2">
                        {current.metrics.map((m) => (
                            <span key={m} className="text-[11px] font-semibold text-indigo-700 bg-indigo-50/80 border border-indigo-100 px-2.5 py-1 rounded-md">
                                {m}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const FAQRow = ({ question, answer }: { question: string; answer: string }) => {
    const [open, setOpen] = useState(false);

    return (
        <div className="border-b border-slate-200/90 last:border-b-0">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                aria-expanded={open}
            >
                <span className="text-base font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {question}
                </span>
                <span className={`p-1 rounded-lg text-slate-400 group-hover:text-slate-700 transition-transform duration-200 ${open ? 'rotate-45 text-indigo-600' : ''}`}>
                    <Plus size={18} />
                </span>
            </button>
            {open && (
                <div className="pb-5 pr-8 text-sm text-slate-600 leading-relaxed animate-in fade-in duration-150">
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
                name: 'Is ATSense completely free to use?',
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes. Every tool on ATSense—including ATS Resume Grader, Resume Builder, Job Matcher, Cover Letter Generator, LinkedIn Optimizer, and Interview Prep—is completely free and unlocked with no paywalls.',
                },
            },
            {
                '@type': 'Question',
                name: 'How does the ATS Resume Checker work?',
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'It parses your PDF or DOCX the same way Workday, Naukri, Greenhouse, and Taleo extract text, scoring your formatting, headings, keyword alignment, and measurable impact.',
                },
            },
            {
                '@type': 'Question',
                name: 'Why do two-column resumes fail ATS screening?',
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Many enterprise parsers read text strictly left-to-right. Multi-column tables, skill bars, and icons often scramble experience dates and skills, dropping your match score.',
                },
            },
            {
                '@type': 'Question',
                name: 'Can I tailor my resume for different job postings?',
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes. Paste any job description into Job Matcher to spot missing skills immediately and update your resume before applying.',
                },
            },
        ],
    };

    return (
        <>
            <ExitIntentPopup />
            <main
                id="main-content"
                className="font-sans bg-white text-slate-900 overflow-hidden"
                onDragEnter={handleDrag}
            >
                <SEO
                    title="ATSense — Free AI Resume Builder & ATS Score Checker"
                    description="Audit your resume against Workday, Naukri, and Greenhouse ATS filters. Build clean resumes, match job keywords, write cover letters, and prep for interviews—100% free."
                    keywords="ats resume checker, free cv maker, resume builder india, pass applicant tracking systems, ai cover letter"
                    schemas={[faqSchema]}
                />

                {dragActive && (
                    <div
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex flex-col items-center justify-center border-2 border-dashed border-indigo-400 p-8"
                    >
                        <Upload size={48} className="text-indigo-300 animate-bounce mb-4" />
                        <h3 className="text-2xl font-bold text-white mb-1">Drop your resume to import</h3>
                        <p className="text-sm text-slate-300">Supports PDF &amp; DOCX — parsed in seconds.</p>
                    </div>
                )}

                {/* HERO */}
                <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 border-b border-slate-100">
                    {/* Subtle architectural dot pattern */}
                    <div
                        className="absolute inset-0 pointer-events-none opacity-60"
                        style={{
                            backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
                            backgroundSize: '28px 28px',
                            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 25%, #000 50%, transparent 100%)',
                        }}
                    />

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
                            {/* Hero Copy */}
                            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
                                <Link
                                    to="/resume-grader"
                                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 hover:bg-indigo-50 border border-slate-200/80 text-xs font-semibold text-slate-700 transition-colors"
                                >
                                    <Sparkles size={13} className="text-indigo-600" />
                                    <span>All 6 AI Career Tools Free &amp; Unlocked</span>
                                    <ArrowRight size={12} className="text-slate-400" />
                                </Link>

                                <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.035em] leading-[1.06] text-slate-950">
                                    Resumes engineered to clear{' '}
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-600">
                                        hiring filters.
                                    </span>
                                </h1>

                                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                                    Audit your PDF against Naukri, Workday &amp; Greenhouse parsers, uncover missing job keywords, and generate STAR impact bullets in seconds—with zero paywalls.
                                </p>

                                {/* Primary Action Buttons */}
                                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
                                    <button
                                        type="button"
                                        disabled={importing}
                                        onClick={() => fileInputRef.current?.click()}
                                        className="px-6 py-3.5 rounded-xl bg-slate-950 hover:bg-indigo-600 text-white text-sm font-semibold shadow-sm transition-all inline-flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                                    >
                                        {importing ? <RefreshCw size={16} className="animate-spin" /> : <Upload size={16} />}
                                        <span>{importing ? 'Importing Resume…' : 'Upload Resume Free (PDF/DOCX)'}</span>
                                    </button>

                                    <Link
                                        to="/builder"
                                        className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 text-sm font-semibold transition-all inline-flex items-center justify-center gap-2"
                                    >
                                        <span>Open Resume Studio</span>
                                        <ArrowRight size={15} />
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

                                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 pt-1 text-xs text-slate-500 font-medium">
                                    <span className="inline-flex items-center gap-1.5">
                                        <CheckCircle2 size={14} className="text-emerald-600" /> No sign-up required
                                    </span>
                                    <span className="inline-flex items-center gap-1.5">
                                        <CheckCircle2 size={14} className="text-emerald-600" /> 100% ATS-safe templates
                                    </span>
                                    <Link to="/resume-grader" className="text-indigo-600 hover:text-indigo-700 font-semibold inline-flex items-center gap-1">
                                        Quick score check <ArrowUpRight size={13} />
                                    </Link>
                                </div>
                            </div>

                            {/* Hero Product Preview */}
                            <div className="lg:col-span-6">
                                <HeroPreviewCard />
                            </div>
                        </div>
                    </div>
                </section>

                {/* BENCHMARKS & HIRING ORGANIZATIONS */}
                <section className="py-10 bg-slate-50/70 border-b border-slate-100">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:divide-x divide-slate-200/80 text-center">
                            {[
                                { value: '45,000+', label: 'Resumes Audited' },
                                { value: '98.2%', label: 'Parser Compatibility' },
                                { value: '3.4x', label: 'More Recruiter Callbacks' },
                                { value: '< 15s', label: 'Instant ATS Score' },
                            ].map((stat) => (
                                <div key={stat.label} className="px-2">
                                    <div className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight tabular-nums">
                                        {stat.value}
                                    </div>
                                    <p className="text-xs text-slate-500 font-medium mt-1">{stat.label}</p>
                                </div>
                            ))}
                        </div>

                        <div className="pt-6 border-t border-slate-200/70 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
                            <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                                Tuned for teams at
                            </span>
                            {['Google', 'Amazon', 'Microsoft', 'Zoho', 'TCS', 'Infosys', 'Stripe', 'Atlassian'].map((co) => (
                                <span key={co} className="text-sm font-bold text-slate-400 hover:text-slate-700 transition-colors">
                                    {co}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* BENTO TOOLKIT: ALL 6 FREE AI TOOLS */}
                <section className="py-20 sm:py-24 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
                            <div className="max-w-2xl">
                                <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 mb-2">
                                    Complete Career Suite
                                </p>
                                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-slate-950">
                                    One workspace. Six unlocked AI tools.
                                </h2>
                                <p className="text-slate-600 mt-3 text-base">
                                    No locked results or surprise subscriptions. Audit, tailor, write, and practice free.
                                </p>
                            </div>
                            <Link
                                to="/templates"
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 shrink-0"
                            >
                                Browse Resume Templates <ArrowRight size={15} />
                            </Link>
                        </div>

                        {/* 2 + 4 Bento Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
                            {/* Featured Tool 1 */}
                            <Link
                                to="/resume-grader"
                                className="lg:col-span-6 group p-7 rounded-2xl bg-slate-50/70 hover:bg-white border border-slate-200/90 hover:border-indigo-300 hover:shadow-lg transition-all flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-5">
                                        <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
                                            <Target size={20} />
                                        </div>
                                        <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                                            Free Instant Scan
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-950 group-hover:text-indigo-600 transition-colors">
                                        ATS Resume Grader
                                    </h3>
                                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                                        Upload any PDF or Word resume for a 100-point diagnostic score checking layout traps, section hierarchy, and keyword readiness.
                                    </p>
                                </div>
                                <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between text-xs font-semibold text-indigo-600">
                                    <span>Check your ATS score</span>
                                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                </div>
                            </Link>

                            {/* Featured Tool 2 */}
                            <Link
                                to="/builder"
                                className="lg:col-span-6 group p-7 rounded-2xl bg-slate-50/70 hover:bg-white border border-slate-200/90 hover:border-indigo-300 hover:shadow-lg transition-all flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-5">
                                        <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
                                            <FileCheck2 size={20} />
                                        </div>
                                        <span className="text-[11px] font-semibold text-slate-600 bg-white border border-slate-200 px-2.5 py-0.5 rounded-full">
                                            Clean PDF Export
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-950 group-hover:text-indigo-600 transition-colors">
                                        AI Resume Studio
                                    </h3>
                                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                                        Import your existing CV or start fresh with single-column ATS layouts, AI executive summary writer, and 1-click STAR bullet upgrades.
                                    </p>
                                </div>
                                <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between text-xs font-semibold text-indigo-600">
                                    <span>Open Resume Builder</span>
                                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                </div>
                            </Link>

                            {/* Secondary 4 Tools */}
                            {[
                                {
                                    to: '/job-matcher',
                                    title: 'Smart Job Matcher',
                                    desc: 'Compare your resume against any job description to catch missing keywords.',
                                    icon: <Briefcase size={18} className="text-sky-600" />,
                                },
                                {
                                    to: '/cover-letters',
                                    title: 'Cover Letter AI',
                                    desc: 'Generate concise 3-paragraph cover letters tailored to each role.',
                                    icon: <FileText size={18} className="text-emerald-600" />,
                                },
                                {
                                    to: '/linkedin-optimizer',
                                    title: 'LinkedIn Optimizer',
                                    desc: 'Upgrade headlines, About summaries, and recruiter search keywords.',
                                    icon: <Linkedin size={18} className="text-blue-600" />,
                                },
                                {
                                    to: '/interview-prep',
                                    title: 'Interview Simulator',
                                    desc: 'Practice role questions and get instant AI scoring with sample answers.',
                                    icon: <MessageSquare size={18} className="text-violet-600" />,
                                },
                            ].map((tool) => (
                                <Link
                                    key={tool.to}
                                    to={tool.to}
                                    className="lg:col-span-3 group p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-4">
                                            {tool.icon}
                                        </div>
                                        <h3 className="text-base font-bold text-slate-950 group-hover:text-indigo-600 transition-colors">
                                            {tool.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                                            {tool.desc}
                                        </p>
                                    </div>
                                    <div className="mt-5 flex items-center gap-1 text-xs font-semibold text-indigo-600">
                                        <span>Open free</span>
                                        <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* INTERACTIVE BEFORE / AFTER STUDIO */}
                <section className="py-20 bg-slate-50/70 border-y border-slate-100">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <InteractiveDiffStudio />
                    </div>
                </section>

                {/* SOCIAL PROOF + BLOG PLAYBOOK */}
                <section className="py-20 sm:py-24 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
                        {/* Candidate Stories */}
                        <div>
                            <div className="max-w-xl mb-10">
                                <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 mb-2">
                                    Candidate Outcomes
                                </p>
                                <h2 className="text-3xl font-bold tracking-[-0.03em] text-slate-950">
                                    Built for real shortlists, not vanity scores.
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {[
                                    {
                                        quote: 'Applied to 60+ backend roles on Naukri with barely any replies. Fixing missing system keywords lifted my callbacks inside two weeks.',
                                        name: 'Arjun Menon',
                                        meta: 'Senior Backend Engineer · Bengaluru · Amazon',
                                    },
                                    {
                                        quote: 'Turned plain internship tasks into quantified bullets and used the Interview Simulator to rehearse every behavioral round.',
                                        name: 'Priya Nair',
                                        meta: 'Product Analyst · Kochi · Zoho',
                                    },
                                    {
                                        quote: 'My two-column Canva CV looked clean to me but failed Workday extraction. Switching to an ATSense single-column template fixed it immediately.',
                                        name: 'David Adebayo',
                                        meta: 'Fullstack Developer · Remote · Stripe',
                                    },
                                ].map((item) => (
                                    <div key={item.name} className="p-6 rounded-2xl bg-slate-50/60 border border-slate-200/80 flex flex-col justify-between">
                                        <p className="text-sm text-slate-700 leading-relaxed mb-6">
                                            &ldquo;{item.quote}&rdquo;
                                        </p>
                                        <div className="pt-4 border-t border-slate-200/70">
                                            <p className="text-sm font-bold text-slate-950">{item.name}</p>
                                            <p className="text-xs text-slate-500 mt-0.5">{item.meta}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Latest Career Playbook Articles */}
                        {recentPosts.length > 0 && (
                            <div className="pt-16 border-t border-slate-100">
                                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 mb-2">
                                            2026 Career Playbook
                                        </p>
                                        <h2 className="text-3xl font-bold tracking-[-0.03em] text-slate-950">
                                            Latest ATS &amp; job search guides
                                        </h2>
                                    </div>
                                    <Link to="/blog" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1">
                                        View all guides <ArrowRight size={15} />
                                    </Link>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {recentPosts.map((post, idx) => (
                                        <Link
                                            key={post.id || post.slug}
                                            to={`/blog/${post.slug || post.id}`}
                                            className="group rounded-2xl border border-slate-200/80 bg-white overflow-hidden hover:border-indigo-300 hover:shadow-lg transition-all flex flex-col h-full"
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
                                                        img.src = getFallbackBlogImage(idx);
                                                    }}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                />
                                            </div>
                                            <div className="p-6 flex flex-col flex-1">
                                                <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-400 mb-2">
                                                    <span className="text-indigo-600">{post.category || 'ATS Tips'}</span>
                                                    <span>·</span>
                                                    <span>{formatBlogDate(post.created_at)}</span>
                                                    <span>·</span>
                                                    <span className="inline-flex items-center gap-1"><Clock size={11} /> {estimateReadMinutes(post.content)} min</span>
                                                </div>
                                                <h3 className="text-base font-bold text-slate-950 group-hover:text-indigo-600 transition-colors line-clamp-2 mb-2">
                                                    {post.title}
                                                </h3>
                                                <p className="text-xs text-slate-600 line-clamp-2 flex-1">{post.excerpt}</p>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </section>

                {/* CLEAN HAIRLINE FAQ */}
                <section className="py-20 bg-slate-50/60 border-t border-slate-100">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                            <div className="lg:col-span-4">
                                <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 mb-2">FAQ</p>
                                <h2 className="text-3xl font-bold tracking-[-0.03em] text-slate-950">
                                    Common questions
                                </h2>
                                <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                                    Everything you need to know about ATS compliance and ATSense tools.
                                </p>
                            </div>
                            <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 px-6 sm:px-8">
                                {faqSchema.mainEntity.map((faq) => (
                                    <FAQRow key={faq.name} question={faq.name} answer={faq.acceptedAnswer.text} />
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* CRISP FINAL CTA CARD */}
                <section className="py-16 sm:py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="rounded-3xl bg-slate-950 text-white px-6 py-12 sm:px-14 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative overflow-hidden">
                            <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-indigo-600/20 blur-3xl pointer-events-none" />
                            <div className="relative z-10 max-w-2xl">
                                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300 mb-3">
                                    <Zap size={13} /> Free · Instant · No Credit Card
                                </div>
                                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
                                    Ready to see your real ATS score?
                                </h2>
                                <p className="text-slate-400 mt-3 text-sm sm:text-base leading-relaxed">
                                    Upload your resume for an instant diagnostic or craft an ATS-compliant CV in minutes.
                                </p>
                            </div>
                            <div className="relative z-10 flex flex-col sm:flex-row gap-3 shrink-0">
                                <Link
                                    to="/resume-grader"
                                    className="px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all inline-flex items-center justify-center gap-2"
                                >
                                    <Target size={16} /> Check ATS Score Free
                                </Link>
                                <Link
                                    to="/builder"
                                    className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-semibold transition-all inline-flex items-center justify-center gap-2"
                                >
                                    Open Studio <ArrowRight size={15} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Sticky Mobile Bottom CTA Bar */}
                <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-2.5 shadow-[0_-8px_24px_rgba(15,23,42,0.08)] flex items-center gap-2.5">
                    <Link
                        to="/resume-grader"
                        className="flex-1 py-2.5 px-3 rounded-xl bg-slate-950 text-white font-semibold text-xs text-center flex items-center justify-center gap-1.5"
                    >
                        <Target size={14} />
                        <span>Free ATS Score</span>
                    </Link>
                    <Link
                        to="/builder"
                        className="py-2.5 px-3.5 rounded-xl bg-indigo-600 text-white font-semibold text-xs flex items-center justify-center gap-1"
                    >
                        <span>Builder</span>
                        <ArrowRight size={13} />
                    </Link>
                </div>
            </main>
        </>
    );
};

export default Landing;
