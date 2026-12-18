import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, CheckCircle2, Sparkles } from 'lucide-react';
import { BrandLogo } from './Logo';
import api from '../services/api';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const isOldDomain = typeof window !== 'undefined'
        && ['atsense.online', 'www.atsense.online'].includes(window.location.hostname.toLowerCase());
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubscribe = async (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = email.trim();
        if (!trimmed) return;
        setStatus('loading');
        setErrorMessage('');
        try {
            const res = await api.post('/newsletter', {
                email: trimmed,
                type: 'newsletter',
                name: 'Newsletter Subscriber',
                subject: 'Footer Newsletter Signup',
                message: `Newsletter subscription from ${window.location.pathname || '/'}`,
            });
            if (res.data?.success) {
                setStatus('success');
                setEmail('');
            } else {
                setStatus('error');
                setErrorMessage(res.data?.message || 'Unable to subscribe right now. Please try again.');
            }
        } catch (err: any) {
            setStatus('error');
            setErrorMessage(
                err?.response?.data?.errors?.email?.[0]
                || err?.response?.data?.message
                || 'Could not save your subscription right now. Please try again.'
            );
        }
    };

    return (
        <footer className="relative bg-slate-50 border-t border-slate-200 mt-auto overflow-hidden pb-16 md:pb-0 print:hidden">
            {/* Subtle background pattern */}
            <div className="absolute inset-0 overflow-hidden opacity-20">
                <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-100 rounded-full blur-[100px]"></div>
                <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-violet-100 rounded-full blur-[120px]"></div>
            </div>

            <div className="max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 py-8 relative z-10">
                {/* Newsletter Section */}
                <div className="mb-8 p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 relative overflow-hidden shadow-2xl">
                    {/* Animated accent orbs */}
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute top-0 left-1/4 w-64 h-64 bg-indigo-500/15 rounded-full blur-3xl animate-float"></div>
                        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl animate-float-slow"></div>
                    </div>

                    <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                        <div className="text-center lg:text-left">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 text-indigo-300 font-bold text-sm mb-4">
                                <Sparkles className="w-4 h-4 animate-pulse" />
                                <span>Weekly AI Insights</span>
                            </div>
                            <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">Get Job Search Tips</h3>
                            <p className="text-slate-400 font-medium">Join 100+ job seekers getting our weekly AI career insights.</p>
                        </div>

                        {status === 'success' ? (
                            <div className="flex items-center gap-3 bg-emerald-500/15 backdrop-blur-xl px-6 py-4 rounded-full border border-emerald-500/30 animate-fade-in shadow-lg">
                                <CheckCircle2 className="text-emerald-400" size={24} />
                                <span className="text-white font-bold">You're on the list! Check your inbox soon.</span>
                            </div>
                        ) : (
                            <div className="w-full max-w-md">
                                <form onSubmit={handleSubscribe} className="flex w-full gap-3">
                                    <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                                    <input
                                        id="newsletter-email"
                                        type="email"
                                        required
                                        placeholder="Enter your email"
                                        aria-label="Newsletter email address"
                                        className="flex-1 px-6 py-3.5 rounded-xl bg-white/10 backdrop-blur-xl border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-medium"
                                        value={email}
                                        onChange={(e) => {
                                            setEmail(e.target.value);
                                            if (status === 'error') {
                                                setStatus('idle');
                                                setErrorMessage('');
                                            }
                                        }}
                                        disabled={status === 'loading'}
                                    />
                                    <button
                                        type="submit"
                                        disabled={status === 'loading'}
                                        className="px-6 py-3.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20 active:scale-95 disabled:opacity-50 flex items-center gap-2 duration-200"
                                    >
                                        {status === 'loading' ? (
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        ) : (
                                            <>
                                                Subscribe
                                                <Send size={16} />
                                            </>
                                        )}
                                    </button>
                                </form>
                                {status === 'error' && errorMessage && (
                                    <p className="mt-2 text-xs font-medium text-rose-300">{errorMessage}</p>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-8">
                    {/* Brand Section */}
                    <div className="col-span-2 lg:col-span-2">
                        <Link to="/" className="inline-flex items-center mb-6 group">
                            <BrandLogo size="md" />
                        </Link>

                        <p className="text-gray-600 leading-relaxed max-w-sm mb-4 font-medium">
                            Helping job seekers land their dream jobs with AI-powered resume optimization and intelligent insights.
                        </p>

                        {isOldDomain && (
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200/80 text-indigo-800 text-xs font-bold mb-6">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                                <span>Moving to <strong className="text-indigo-950">atsense.in</strong> on December 20</span>
                            </div>
                        )}

                        <div className="mb-8">
                            <a href="https://www.producthunt.com/products/atsense?embed=true&amp;utm_source=badge-featured&amp;utm_medium=badge&amp;utm_campaign=badge-atsense" target="_blank" rel="noopener noreferrer">
                                <img 
                                    alt="ATSense - #1 Free ATS Resume Builder &amp; ATS Checker | Product Hunt" 
                                    width="250" 
                                    height="54" 
                                    src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1118763&amp;theme=neutral&amp;t=1775656443723" 
                                    className="w-[200px] h-auto"
                                />
                            </a>
                        </div>
                    </div>

                    {/* Product Links */}
                    <div className="group">
                        <h3 className="font-black text-gray-900 mb-6 text-sm uppercase tracking-wider underline decoration-indigo-200 decoration-2 underline-offset-4">Solutions</h3>
                        <ul className="space-y-3 text-sm text-gray-600 font-medium">
                            <li><Link to="/builder" className="hover:text-indigo-600 transition-all hover:translate-x-1 inline-block">AI Resume Builder</Link></li>
                            <li><Link to="/resume-grader" className="hover:text-indigo-600 transition-all hover:translate-x-1 inline-block">Free ATS Grader</Link></li>
                            <li><Link to="/job-matcher" className="hover:text-indigo-600 transition-all hover:translate-x-1 inline-block">Smart Job Matcher</Link></li>
                            <li><Link to="/interview-prep" className="hover:text-indigo-600 transition-all hover:translate-x-1 inline-block">Interview Simulator</Link></li>
                            <li><Link to="/templates" className="hover:text-indigo-600 transition-all hover:translate-x-1 inline-block">CV Templates</Link></li>
                        </ul>
                    </div>

                    {/* ATS Guides & Compare */}
                    <div className="group">
                        <h3 className="font-black text-gray-900 mb-6 text-sm uppercase tracking-wider underline decoration-purple-200 decoration-2 underline-offset-4">Guides &amp; Compare</h3>
                        <ul className="space-y-3 text-sm text-gray-600 font-medium">
                            <li><Link to="/tailor/google" className="hover:text-purple-600 transition-all hover:translate-x-1 inline-block">Google ATS Tailor</Link></li>
                            <li><Link to="/tailor/amazon" className="hover:text-purple-600 transition-all hover:translate-x-1 inline-block">Amazon ATS Tailor</Link></li>
                            <li><Link to="/tailor/microsoft" className="hover:text-purple-600 transition-all hover:translate-x-1 inline-block">Microsoft ATS Tailor</Link></li>
                            <li><Link to="/vs/jobscan" className="hover:text-purple-600 transition-all hover:translate-x-1 inline-block">ATSense vs Jobscan</Link></li>
                            <li><Link to="/vs/resumeworded" className="hover:text-purple-600 transition-all hover:translate-x-1 inline-block">ATSense vs Resume Worded</Link></li>
                            <li><Link to="/vs/enhancv" className="hover:text-purple-600 transition-all hover:translate-x-1 inline-block">ATSense vs Enhancv</Link></li>
                        </ul>
                    </div>

                    {/* Legal & Company Links */}
                    <div className="group">
                        <h3 className="font-black text-gray-900 mb-6 text-sm uppercase tracking-wider underline decoration-indigo-200 decoration-2 underline-offset-4">Company &amp; Legal</h3>
                        <ul className="space-y-3 text-sm text-gray-600 font-medium">
                            <li><Link to="/about" className="hover:text-indigo-600 transition-all hover:translate-x-1 inline-block">About Us</Link></li>
                            <li><Link to="/blogs" className="hover:text-indigo-600 transition-all hover:translate-x-1 inline-block">Blogs &amp; Insights</Link></li>
                            <li><Link to="/contact" className="hover:text-indigo-600 transition-all hover:translate-x-1 inline-block">Contact</Link></li>
                            <li><Link to="/privacy" className="hover:text-indigo-600 transition-all hover:translate-x-1 inline-block">Privacy Policy</Link></li>
                            <li><Link to="/terms" className="hover:text-indigo-600 transition-all hover:translate-x-1 inline-block">Terms of Service</Link></li>
                            <li><Link to="/security" className="hover:text-indigo-600 transition-all hover:translate-x-1 inline-block">Data Security</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-4 border-t border-gradient-to-r from-transparent via-purple-200 to-transparent text-center">
                    <p className="text-sm text-gray-500 font-medium mb-1">
                        &copy; {currentYear} ATSense. All rights reserved.
                    </p>
                    <div className="flex justify-center gap-6 mt-2">
                        <a href="/sitemap.xml" className="text-[10px] text-gray-400 font-bold uppercase tracking-widest hover:text-indigo-600 transition-colors">Sitemap</a>
                        <span className="text-gray-200">|</span>
                        <Link to="/security" className="text-[10px] text-gray-400 font-bold uppercase tracking-widest hover:text-indigo-600 transition-colors">Infra Status: 100%</Link>
                    </div>

                </div>
            </div>
        </footer>
    );
};

export default Footer;
