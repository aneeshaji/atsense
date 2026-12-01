import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
    Search, ArrowRight, Sparkles, Target, Linkedin, FileText,
    Briefcase, Clock, Calendar, MessageSquare, ChevronDown, CheckCircle2, FileCheck2
} from 'lucide-react';
import SEO from '../components/SEO';
import BlogLeadMagnet from '../components/BlogLeadMagnet';
import api from '../services/api';
import { estimateReadMinutes, formatBlogDate } from '../utils/blogUtils';

const CATEGORIES = ['All', 'ATS Tips', 'Resume Writing', 'LinkedIn', 'Cover Letters', 'Job Search', 'Interview Prep'];
const QUICK_TOPICS = ['ATS', 'Fresher', 'LinkedIn', 'Naukri', 'Cover Letter', 'STAR'];

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "How do I beat ATS resume screening in 2026?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Use a clean single-column layout, mirror exact keywords from the job description inside recent experience bullets, use standard section headings (Experience, Education, Skills), and keep contact details out of headers/footers."
            }
        },
        {
            "@type": "Question",
            "name": "What is a good ATS resume match score?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Aim for 80% or higher against a target job description. Scores below 65% usually indicate missing required tools, role titles, or formatting issues that reduce recruiter ranking."
            }
        },
        {
            "@type": "Question",
            "name": "Are ATSense AI resume tools completely free?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. ATS Resume Grader, Resume Builder, Job Matcher, Cover Letter Generator, LinkedIn Optimizer, and Interview Prep Simulator are completely unlocked and free to use."
            }
        },
        {
            "@type": "Question",
            "name": "Should I tailor my resume for every job application?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes—tailoring your summary and top 3 experience bullets to match each job description typically improves interview callbacks far more than mass-sending one generic PDF."
            }
        }
    ]
};

const getCategoryIcon = (category?: string) => {
    switch (category) {
        case 'ATS Tips': return <Target size={24} />;
        case 'LinkedIn': return <Linkedin size={24} />;
        case 'Cover Letters': return <FileText size={24} />;
        case 'Job Search': return <Briefcase size={24} />;
        case 'Interview Prep': return <MessageSquare size={24} />;
        default: return <FileCheck2 size={24} />;
    }
};

const Blog = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [blogPosts, setBlogPosts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await api.get('/posts');
                setBlogPosts(Array.isArray(res.data) ? res.data : []);
            } catch (err) {
                console.error('Failed to fetch blog posts:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchPosts();
    }, []);

    const categoryCounts = useMemo(() => {
        const counts: Record<string, number> = { All: blogPosts.length };
        for (const post of blogPosts) {
            const cat = post.category || 'ATS Tips';
            counts[cat] = (counts[cat] || 0) + 1;
        }
        return counts;
    }, [blogPosts]);

    const filteredPosts = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return blogPosts.filter(post => {
            const matchesSearch = !q ||
                post.title?.toLowerCase().includes(q) ||
                post.excerpt?.toLowerCase().includes(q) ||
                post.category?.toLowerCase().includes(q);
            const matchesCategory = selectedCategory === 'All' || (post.category || 'ATS Tips') === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [blogPosts, searchQuery, selectedCategory]);

    const showSpotlight = selectedCategory === 'All' && !searchQuery.trim() && filteredPosts.length > 0;
    const spotlightPost = showSpotlight ? filteredPosts[0] : null;
    const gridPosts = showSpotlight ? filteredPosts.slice(1) : filteredPosts;
    const firstHalfPosts = gridPosts.slice(0, 3);
    const remainingPosts = gridPosts.slice(3);

    const renderPostCard = (post: any, idx: number) => (
        <Link
            key={post.id || post.slug}
            to={`/blog/${post.slug || post.id}`}
            className="group flex flex-col bg-white border border-slate-200/80 rounded-3xl overflow-hidden hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-100/60 transition-all duration-300 hover:-translate-y-1 h-full"
        >
            <div className="h-44 bg-slate-100 flex items-center justify-center relative overflow-hidden shrink-0 border-b border-slate-100">
                {post.cover_image ? (
                    <img
                        src={post.cover_image}
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <>
                        <div className={`absolute inset-0 bg-gradient-to-br ${idx % 3 === 0 ? 'from-indigo-50 to-purple-50' : idx % 3 === 1 ? 'from-sky-50 to-indigo-50' : 'from-emerald-50 to-teal-50'}`} />
                        <div className="relative z-10 w-14 h-14 rounded-2xl bg-white shadow-md border border-slate-100 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform duration-300">
                            {getCategoryIcon(post.category)}
                        </div>
                    </>
                )}
                <div className="absolute top-4 left-4">
                    <span className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-extrabold text-slate-800 shadow-sm uppercase tracking-wider border border-slate-200/60">
                        {post.category || 'ATS Tips'}
                    </span>
                </div>
            </div>

            <div className="p-6 sm:p-7 flex flex-col flex-1">
                <div className="flex items-center gap-2.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                    <span className="inline-flex items-center gap-1"><Calendar size={12} /> {formatBlogDate(post.created_at)}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1"><Clock size={12} /> {estimateReadMinutes(post.content)} min read</span>
                </div>

                <h3 className="text-lg sm:text-xl font-black text-slate-900 mb-2.5 leading-snug group-hover:text-indigo-600 transition-colors line-clamp-2">
                    {post.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 mb-6 flex-1">
                    {post.excerpt}
                </p>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold text-indigo-600">
                    <span>Read Full Guide</span>
                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </div>
            </div>
        </Link>
    );

    return (
        <div className="bg-white min-h-screen font-sans pb-20">
            <SEO
                title="Career & ATS Playbook — Resume Tips, Naukri/Workday Guides & Interview Prep"
                description="Actionable guides on beating ATS filters, Naukri & LinkedIn optimization, cover letter formulas, and interview prep. Updated for 2026."
                keywords="resume tips 2026, how to beat ats, naukri ats resume, linkedin optimization, interview prep"
                url="https://atsense.online/blog"
                schemas={[faqSchema]}
            />

            {/* Light SaaS Editorial Hero */}
            <section className="relative pt-24 pb-14 sm:pt-28 sm:pb-16 overflow-hidden bg-gradient-to-b from-slate-50 via-indigo-50/30 to-white border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 font-bold text-xs mb-5">
                        <Sparkles size={13} className="text-indigo-600" />
                        2026 Career &amp; ATS Playbook · Updated Weekly
                    </div>

                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 mb-4 leading-[1.08] tracking-tight max-w-4xl mx-auto">
                        Write Better Resumes.{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                            Get 3x More Callbacks.
                        </span>
                    </h1>

                    <p className="text-base sm:text-lg text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
                        Zero-fluff guides on Naukri, Workday &amp; Greenhouse ATS algorithms, before/after resume rewrites, LinkedIn SEO, and STAR interview formulas.
                    </p>

                    {/* Search Bar */}
                    <div className="max-w-xl mx-auto relative">
                        <div className="flex items-center bg-white border border-slate-200 rounded-2xl px-4 py-1.5 shadow-lg shadow-slate-200/50 focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-100 transition-all">
                            <Search className="h-5 w-5 text-slate-400 shrink-0" />
                            <input
                                type="text"
                                className="w-full px-3 py-3 bg-transparent text-slate-900 placeholder-slate-400 focus:outline-none text-sm font-medium"
                                placeholder="Search ATS keywords, fresher format, LinkedIn, interview..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery('')}
                                    className="text-xs font-bold text-slate-400 hover:text-slate-700 px-2"
                                >
                                    Clear
                                </button>
                            )}
                        </div>

                        {/* Quick Search Chips */}
                        <div className="flex flex-wrap items-center justify-center gap-2 mt-3.5 text-xs">
                            <span className="text-slate-400 font-semibold">Popular:</span>
                            {QUICK_TOPICS.map(topic => (
                                <button
                                    key={topic}
                                    onClick={() => setSearchQuery(topic)}
                                    className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600 font-semibold transition-colors"
                                >
                                    {topic}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quick Free-Tool Strip */}
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                        <Link
                            to="/resume-grader"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold uppercase tracking-wider shadow-md shadow-indigo-200 transition-all"
                        >
                            <FileCheck2 size={14} /> Check Your ATS Score Free
                        </Link>
                        <Link
                            to="/builder"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-extrabold uppercase tracking-wider transition-all"
                        >
                            Build ATS Resume <ArrowRight size={14} />
                        </Link>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
                            <CheckCircle2 size={13} /> All Tools 100% Unlocked
                        </span>
                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
                {/* Category Pills with Counts */}
                <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-10 scrollbar-hide justify-start sm:justify-center">
                    {CATEGORIES.map(cat => {
                        const count = categoryCounts[cat] ?? 0;
                        const active = selectedCategory === cat;
                        return (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`shrink-0 px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 ${
                                    active
                                        ? 'bg-slate-900 text-white shadow-md'
                                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80'
                                }`}
                            >
                                <span>{cat}</span>
                                <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${active ? 'bg-white/20 text-white' : 'bg-white text-slate-500'}`}>
                                    {count}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div key={i} className="bg-slate-100 h-96 rounded-3xl animate-pulse border border-slate-200/60" />
                        ))}
                    </div>
                ) : (
                    <>
                        {/* Featured Spotlight Article */}
                        {spotlightPost && (
                            <Link
                                to={`/blog/${spotlightPost.slug || spotlightPost.id}`}
                                className="group mb-12 grid grid-cols-1 lg:grid-cols-12 bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-indigo-100/60 hover:border-indigo-300 transition-all duration-300"
                            >
                                <div className="lg:col-span-6 h-64 lg:h-auto min-h-[280px] bg-slate-100 relative overflow-hidden">
                                    {spotlightPost.cover_image ? (
                                        <img
                                            src={spotlightPost.cover_image}
                                            alt={spotlightPost.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center text-indigo-600">
                                            {getCategoryIcon(spotlightPost.category)}
                                        </div>
                                    )}
                                    <div className="absolute top-5 left-5 flex items-center gap-2">
                                        <span className="px-3 py-1 rounded-full bg-indigo-600 text-white text-[10px] font-black uppercase tracking-wider shadow-md">
                                            Featured Guide
                                        </span>
                                        <span className="px-3 py-1 rounded-full bg-white/95 text-slate-800 text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                                            {spotlightPost.category || 'ATS Tips'}
                                        </span>
                                    </div>
                                </div>

                                <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center">
                                    <div className="flex items-center gap-3 text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                                        <span className="inline-flex items-center gap-1"><Calendar size={13} /> {formatBlogDate(spotlightPost.created_at)}</span>
                                        <span>·</span>
                                        <span className="inline-flex items-center gap-1"><Clock size={13} /> {estimateReadMinutes(spotlightPost.content)} min read</span>
                                    </div>

                                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight mb-4 group-hover:text-indigo-600 transition-colors">
                                        {spotlightPost.title}
                                    </h2>

                                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-7 line-clamp-3">
                                        {spotlightPost.excerpt}
                                    </p>

                                    <div className="inline-flex items-center gap-2 text-sm font-black text-indigo-600">
                                        <span>Read Complete Guide</span>
                                        <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
                                    </div>
                                </div>
                            </Link>
                        )}

                        {/* First Batch of Articles */}
                        {firstHalfPosts.length > 0 && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                                {firstHalfPosts.map((post, idx) => renderPostCard(post, idx))}
                            </div>
                        )}

                        {/* Mid-Feed Newsletter & Free Tool Lead Magnet */}
                        {filteredPosts.length > 0 && <BlogLeadMagnet variant="banner" source="blog_index_banner" />}

                        {/* Remaining Articles */}
                        {remainingPosts.length > 0 && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                                {remainingPosts.map((post, idx) => renderPostCard(post, idx + 3))}
                            </div>
                        )}

                        {filteredPosts.length === 0 && (
                            <div className="text-center py-24 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-sm border border-slate-100 mb-5">
                                    <Search size={28} className="text-slate-300" />
                                </div>
                                <h3 className="text-xl font-black text-slate-900 mb-2">No articles matched your search</h3>
                                <p className="text-sm text-slate-500 mb-6">Try another keyword or clear filters to browse all career playbooks.</p>
                                <button
                                    onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                                    className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-indigo-700 transition-all"
                                >
                                    Reset Filters
                                </button>
                            </div>
                        )}
                    </>
                )}

                {/* Interactive FAQ Accordion */}
                <div className="mt-24 pt-16 border-t border-slate-100">
                    <div className="grid lg:grid-cols-12 gap-10">
                        <div className="lg:col-span-4">
                            <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600">FAQ</span>
                            <h2 className="text-3xl font-black text-slate-900 mt-2 mb-4 leading-tight tracking-tight">
                                ATS &amp; Resume Questions Answered
                            </h2>
                            <p className="text-sm text-slate-600 leading-relaxed mb-6">
                                Straight answers based on how Workday, Greenhouse, and Naukri rank resumes in 2026.
                            </p>
                            <Link
                                to="/resume-grader"
                                className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-indigo-600 hover:text-indigo-700"
                            >
                                Test your resume free <ArrowRight size={14} />
                            </Link>
                        </div>

                        <div className="lg:col-span-8 space-y-3">
                            {faqSchema.mainEntity.map((faq, i) => {
                                const isOpen = openFaq === i;
                                return (
                                    <div key={i} className="bg-slate-50 rounded-2xl border border-slate-200/70 overflow-hidden">
                                        <button
                                            type="button"
                                            onClick={() => setOpenFaq(isOpen ? null : i)}
                                            className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-100/60 transition-colors"
                                        >
                                            <span className="font-bold text-slate-900 text-sm sm:text-base">{faq.name}</span>
                                            <ChevronDown size={18} className={`text-slate-400 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-indigo-600' : ''}`} />
                                        </button>
                                        {isOpen && (
                                            <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-200/50 pt-3 bg-white">
                                                {faq.acceptedAnswer.text}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Blog;
