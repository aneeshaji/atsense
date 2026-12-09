import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    ArrowLeft, Home, FileCheck2, LayoutDashboard, LayoutTemplate, BookOpen, Compass
} from 'lucide-react';
import SEO from '../components/SEO';

export default function NotFound() {
    const location = useLocation();
    const navigate = useNavigate();

    const quickDestinations = [
        {
            to: '/resume-grader',
            label: 'Free ATS Resume Grader',
            desc: 'Scan your PDF against ATS filters instantly',
            icon: FileCheck2,
            accent: 'bg-indigo-50 text-indigo-600 border-indigo-100',
        },
        {
            to: '/builder',
            label: 'AI Resume Builder',
            desc: 'Build & export 9 ATS-standard templates',
            icon: LayoutDashboard,
            accent: 'bg-emerald-50 text-emerald-600 border-emerald-100',
        },
        {
            to: '/templates',
            label: 'ATS Templates',
            desc: 'Browse recruiter-tested layouts',
            icon: LayoutTemplate,
            accent: 'bg-violet-50 text-violet-600 border-violet-100',
        },
        {
            to: '/blogs',
            label: 'Career & ATS Blogs',
            desc: 'Read 2026 resume & job search guides',
            icon: BookOpen,
            accent: 'bg-sky-50 text-sky-600 border-sky-100',
        },
    ];

    return (
        <div className="min-h-[75vh] bg-gradient-to-b from-slate-50 via-white to-slate-50 flex items-center justify-center px-4 sm:px-8 lg:px-12 py-16">
            <SEO
                title="404 — Page Not Found"
                description="The page you are looking for could not be found on ATSense."
                noIndex
            />

            <div className="w-full max-w-3xl text-center">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-extrabold uppercase tracking-widest mb-6">
                    <Compass size={13} />
                    Error 404 · Page Not Found
                </div>

                <div className="text-7xl sm:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 leading-none mb-4 select-none">
                    404
                </div>

                <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mb-3">
                    We couldn&apos;t find that page
                </h1>

                <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto mb-8 leading-relaxed">
                    The link{' '}
                    <code className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-slate-800 text-xs font-mono break-all">
                        {location.pathname}
                    </code>{' '}
                    may have been moved or typed incorrectly. Every ATSense tool below is 100% free and ready to use.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-md transition-all"
                    >
                        <Home size={15} /> Back to Home
                    </Link>
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs sm:text-sm font-bold shadow-xs transition-all"
                    >
                        <ArrowLeft size={15} /> Go Back
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                    {quickDestinations.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.to}
                                to={item.to}
                                className="group p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-indigo-300 hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-start gap-3.5"
                            >
                                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${item.accent}`}>
                                    <Icon size={18} />
                                </div>
                                <div className="min-w-0">
                                    <div className="text-sm font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors">
                                        {item.label}
                                    </div>
                                    <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
