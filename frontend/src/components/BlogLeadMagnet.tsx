import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, Sparkles, FileCheck2 } from 'lucide-react';
import api from '../services/api';

interface BlogLeadMagnetProps {
    variant?: 'banner' | 'card';
    source?: string;
}

/**
 * Reusable high-converting newsletter & free ATS tool CTA block for Blog listing and article pages.
 */
export default function BlogLeadMagnet({ variant = 'banner', source = 'blog_newsletter' }: BlogLeadMagnetProps) {
    const [email, setEmail] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubscribe = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email.trim()) return;
        setSubmitting(true);
        setError(null);
        try {
            await api.post('/newsletter', {
                email: email.trim(),
                type: 'newsletter',
                name: 'Blog Reader',
                subject: `Subscribed via ${source}`,
                message: `Subscribed from ${window.location.pathname}`,
            });
            setSubmitted(true);
            setEmail('');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Please enter a valid email address.');
        } finally {
            setSubmitting(false);
        }
    };

    if (variant === 'card') {
        return (
            <div className="my-12 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-7 sm:p-9 text-white shadow-xl border border-indigo-500/20">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2.5 max-w-xl">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-[11px] font-bold uppercase tracking-wider">
                            <Sparkles size={12} /> 100% Free ATS Toolkit
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                            Apply This Guide to Your Resume in 30 Seconds
                        </h3>
                        <p className="text-sm text-slate-300 leading-relaxed">
                            Scan your PDF for missing ATS keywords or build a single-column resume free—zero lockups, no credit card needed.
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
                        <Link
                            to="/resume-grader"
                            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-extrabold uppercase tracking-wider transition-all shadow-lg shadow-indigo-950/50"
                        >
                            <FileCheck2 size={15} /> Scan Resume Free
                        </Link>
                        <Link
                            to="/builder"
                            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold uppercase tracking-wider transition-all"
                        >
                            Build ATS Resume <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>

                <div className="mt-7 pt-6 border-t border-white/10">
                    {submitted ? (
                        <div className="flex items-center gap-2.5 text-emerald-300 text-sm font-semibold">
                            <CheckCircle2 size={18} />
                            <span>You&apos;re in! Check your inbox for our 2026 ATS Keyword Checklist &amp; weekly job tips.</span>
                        </div>
                    ) : (
                        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                            <div className="flex-1 relative">
                                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter email for the 2026 ATS Checklist & weekly tips..."
                                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={submitting}
                                className="px-5 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-indigo-50 text-xs font-black uppercase tracking-wider transition-all disabled:opacity-60 shrink-0"
                            >
                                {submitting ? 'Sending…' : 'Send Free Checklist'}
                            </button>
                        </form>
                    )}
                    {error && <p className="text-xs text-rose-300 mt-2">{error}</p>}
                </div>
            </div>
        );
    }

    return (
        <div className="my-14 rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 p-7 sm:p-10 text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
            <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-white/10 blur-2xl pointer-events-none" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[11px] font-extrabold uppercase tracking-wider">
                        <Sparkles size={12} /> Free Career Playbook + Alerts
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                        Get Weekly ATS Strategies &amp; Keyword Checklists
                    </h2>
                    <p className="text-sm text-indigo-100 leading-relaxed">
                        Join thousands of job seekers receiving actionable resume tear-downs, hiring trends, and free template drops every week.
                    </p>
                </div>

                <div className="lg:col-span-6 space-y-3">
                    {submitted ? (
                        <div className="bg-white/15 backdrop-blur-sm border border-white/25 rounded-2xl p-4 flex items-center gap-3 text-sm font-semibold">
                            <CheckCircle2 size={20} className="text-emerald-300 shrink-0" />
                            <span>Subscribed! Check your inbox for your welcome guide and ATS tips.</span>
                        </div>
                    ) : (
                        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 bg-white/10 p-2 rounded-2xl border border-white/20 backdrop-blur-sm">
                            <div className="relative flex-1">
                                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-indigo-200" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    className="w-full pl-10 pr-3 py-2.5 bg-transparent text-sm text-white placeholder-indigo-200 focus:outline-none"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={submitting}
                                className="px-5 py-2.5 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 text-xs font-black uppercase tracking-wider transition-all shadow-sm disabled:opacity-60 shrink-0"
                            >
                                {submitting ? 'Joining…' : 'Get Free Guides'}
                            </button>
                        </form>
                    )}
                    {error && <p className="text-xs text-rose-200 font-medium">{error}</p>}
                    <div className="flex flex-wrap items-center gap-4 text-xs text-indigo-100 font-medium pl-1">
                        <Link to="/resume-grader" className="inline-flex items-center gap-1 hover:text-white underline underline-offset-4">
                            Or scan your resume free now <ArrowRight size={12} />
                        </Link>
                        <span>·</span>
                        <Link to="/builder" className="hover:text-white underline underline-offset-4">
                            Open AI Resume Builder
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
