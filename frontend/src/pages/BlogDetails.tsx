import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
    ArrowLeft, Clock, Calendar, Share2, Linkedin, Twitter,
    User, Tag, Sparkles, ArrowRight, Check, FileCheck2, Briefcase, FileText, MessageSquare
} from 'lucide-react';
import SEO from '../components/SEO';
import BrandLoader from '../components/BrandLoader';
import BlogLeadMagnet from '../components/BlogLeadMagnet';
import api from '../services/api';
import parse from 'html-react-parser';
import { estimateReadMinutes, formatBlogDate, getBlogCoverImage, getFallbackBlogImage } from '../utils/blogUtils';

const BlogDetails = () => {
    const { id } = useParams();
    const [post, setPost] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [relatedPosts, setRelatedPosts] = useState<any[]>([]);
    const [readProgress, setReadProgress] = useState(0);
    const [copiedLink, setCopiedLink] = useState(false);

    useEffect(() => {
        const fetchPost = async () => {
            setLoading(true);
            try {
                const res = await api.get(`/posts/${id}`);
                setPost(res.data);

                const allRes = await api.get('/posts');
                const others = (Array.isArray(allRes.data) ? allRes.data : [])
                    .filter((p: any) => p.slug !== id && String(p.id) !== String(id))
                    .slice(0, 3);
                setRelatedPosts(others);
            } catch (err) {
                console.error('Failed to fetch post details:', err);
            } finally {
                setLoading(false);
            }
        };
        if (id) {
            fetchPost();
            window.scrollTo(0, 0);
        }
    }, [id]);

    useEffect(() => {
        const onScroll = () => {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            if (docHeight <= 0) {
                setReadProgress(0);
                return;
            }
            setReadProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const shareUrl = typeof window !== 'undefined' ? window.location.href : 'https://atsense.online/blogs';
    const shareTitle = post?.title || 'ATSense Career Guide';

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(shareUrl);
            setCopiedLink(true);
            setTimeout(() => setCopiedLink(false), 2000);
        } catch {
            // fallback ignored
        }
    };

    const shareTwitter = () => {
        window.open(
            `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`,
            '_blank',
            'noopener,noreferrer'
        );
    };

    const shareLinkedIn = () => {
        window.open(
            `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
            '_blank',
            'noopener,noreferrer'
        );
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <BrandLoader fullScreen label="Loading Career Guide…" />
            </div>
        );
    }

    if (!post) {
        return (
            <div className="min-h-screen bg-white pt-32 text-center px-4">
                <div className="max-w-md mx-auto">
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-slate-100">
                        <Sparkles className="text-slate-300" size={28} />
                    </div>
                    <h1 className="text-2xl font-black text-slate-900 mb-3">Article not found</h1>
                    <p className="text-sm text-slate-500 mb-6">This guide may have been moved or updated by our editorial team.</p>
                    <Link to="/blogs" className="inline-flex items-center gap-2 px-5 py-3 bg-indigo-600 text-white rounded-xl text-xs font-extrabold uppercase tracking-wider hover:bg-indigo-700 transition-all">
                        <ArrowLeft size={16} /> Back to Playbook
                    </Link>
                </div>
            </div>
        );
    }

    const postDate = formatBlogDate(post.created_at);
    const readMinutes = estimateReadMinutes(post.content);

    return (
        <div className="bg-white min-h-screen pb-20 font-sans">
            <SEO
                title={post.meta_title || post.title}
                description={post.meta_description || post.excerpt}
                url={`https://atsense.online/blogs/${post.slug || post.id}`}
                type="article"
            />

            {/* Top Reading Progress Bar */}
            <div className="fixed top-0 left-0 right-0 h-1 bg-slate-100 z-50">
                <div
                    className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-150"
                    style={{ width: `${readProgress}%` }}
                />
            </div>

            {/* Sticky Reading Bar */}
            <div className="bg-white/90 backdrop-blur-md border-b border-slate-100 sticky top-16 z-30 py-3 hidden md:block">
                <div className="max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 flex justify-between items-center gap-4">
                    <Link to="/blogs" className="text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider shrink-0">
                        <ArrowLeft size={14} /> Career Playbook
                    </Link>
                    <p className="text-slate-500 text-xs font-semibold truncate max-w-md">
                        {post.title} · <span className="text-indigo-600">{readMinutes} min read</span>
                    </p>
                    <Link
                        to="/resume-grader"
                        className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-extrabold uppercase tracking-wider transition-colors"
                    >
                        <FileCheck2 size={13} /> Free ATS Check
                    </Link>
                </div>
            </div>

            {/* Editorial Header */}
            <div className="bg-gradient-to-b from-slate-50 to-white pt-16 md:pt-12 pb-10 border-b border-slate-100">
                <div className="max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
                    <div className="mb-5 flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-extrabold uppercase tracking-wider border border-indigo-200/70">
                            <Tag size={12} /> {post.category || 'ATS Tips'}
                        </span>
                        <span className="text-xs font-semibold text-slate-400 inline-flex items-center gap-1">
                            <Clock size={13} /> {readMinutes} min read
                        </span>
                        <span className="text-xs font-semibold text-slate-400 inline-flex items-center gap-1">
                            <Calendar size={13} /> {postDate}
                        </span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 mb-6 leading-[1.12] tracking-tight">
                        {post.title}
                    </h1>

                    <div className="flex flex-wrap items-center justify-between gap-4 pb-8">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-sm">
                                <User size={16} />
                            </div>
                            <div>
                                <p className="text-xs font-extrabold text-slate-900">ATSense Career Research Team</p>
                                <p className="text-[11px] text-slate-500">Recruitment Strategy &amp; ATS Benchmarks</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={shareLinkedIn}
                                title="Share on LinkedIn"
                                className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-indigo-600 hover:border-indigo-200 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                            >
                                <Linkedin size={14} /> Share
                            </button>
                            <button
                                onClick={shareTwitter}
                                title="Share on X"
                                className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-sky-600 hover:border-sky-200 transition-colors"
                            >
                                <Twitter size={14} />
                            </button>
                            <button
                                onClick={handleCopyLink}
                                title="Copy article link"
                                className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                            >
                                {copiedLink ? <><Check size={14} className="text-emerald-600" /> Copied</> : <><Share2 size={14} /> Copy</>}
                            </button>
                        </div>
                    </div>

                    <div className="w-full aspect-[21/9] rounded-3xl overflow-hidden shadow-lg border border-slate-200/70 bg-slate-100">
                        <img
                            src={getBlogCoverImage(post, 0)}
                            alt={post.title}
                            onError={(e) => {
                                const img = e.currentTarget;
                                if (img.dataset.fallbackApplied) return;
                                img.dataset.fallbackApplied = '1';
                                img.src = getFallbackBlogImage(0, post.category);
                            }}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>

            {/* Article Body + Sticky Sidebar */}
            <div className="max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-8">
                        {post.excerpt && (
                            <p className="text-lg sm:text-xl text-slate-700 leading-relaxed font-medium mb-10 border-l-4 border-indigo-600 pl-6 bg-indigo-50/40 py-4 pr-4 rounded-r-2xl">
                                {post.excerpt}
                            </p>
                        )}

                        <article className="blog-content prose prose-slate prose-lg max-w-none
                            prose-headings:text-slate-900 prose-headings:font-black prose-headings:tracking-tight
                            prose-p:text-slate-600 prose-p:leading-relaxed prose-strong:text-slate-900
                            prose-li:text-slate-600 prose-a:text-indigo-600 prose-a:font-semibold hover:prose-a:text-indigo-700
                            prose-blockquote:border-indigo-500 prose-blockquote:bg-slate-50 prose-blockquote:py-3 prose-blockquote:px-5 prose-blockquote:rounded-r-xl">
                            {parse(post.content || '')}
                        </article>

                        {/* High-Converting End-of-Article Lead Magnet + Tool CTAs */}
                        <BlogLeadMagnet variant="card" source={`blog_post_${post.slug || post.id}`} />

                        {/* Editorial Author Card */}
                        <div className="mt-10 bg-slate-50 rounded-2xl p-6 sm:p-7 border border-slate-200/70 flex flex-col sm:flex-row gap-5 items-center sm:items-start text-center sm:text-left">
                            <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-white shrink-0">
                                <User size={24} />
                            </div>
                            <div>
                                <h3 className="text-base font-black text-slate-900">ATSense Career Research Team</h3>
                                <p className="text-indigo-600 font-bold text-[11px] uppercase tracking-wider mb-2">ATS &amp; Hiring Playbooks</p>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    We test real Applicant Tracking Systems across India and global markets so you can spend less time guessing and more time interviewing.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Sticky Right Conversion Sidebar */}
                    <aside className="lg:col-span-4 space-y-6">
                        <div className="sticky top-32 space-y-6">
                            <div className="bg-slate-900 rounded-3xl p-7 text-white shadow-xl border border-slate-800">
                                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold uppercase tracking-wider mb-4">
                                    100% Free · No Sign-up Wall
                                </div>
                                <h3 className="font-black text-xl mb-2 leading-snug">Test Your Resume Against Real ATS Parsers</h3>
                                <p className="text-xs text-slate-300 leading-relaxed mb-5">
                                    Upload your PDF to check formatting, keyword match rate, and missing skills instantly.
                                </p>
                                <div className="space-y-2.5">
                                    <Link
                                        to="/resume-grader"
                                        className="flex items-center justify-center gap-2 w-full py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-colors"
                                    >
                                        <FileCheck2 size={15} /> Scan Resume Free
                                    </Link>
                                    <Link
                                        to="/builder"
                                        className="flex items-center justify-center gap-2 w-full py-3 bg-white/10 hover:bg-white/15 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
                                    >
                                        Build ATS Resume
                                    </Link>
                                </div>
                            </div>

                            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200/80 space-y-3">
                                <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">More Free AI Career Tools</h4>
                                {[
                                    { to: '/job-matcher', label: 'AI Job Description Matcher', icon: <Briefcase size={15} /> },
                                    { to: '/cover-letters', label: 'AI Cover Letter Generator', icon: <FileText size={15} /> },
                                    { to: '/linkedin-optimizer', label: 'LinkedIn Profile Optimizer', icon: <Linkedin size={15} /> },
                                    { to: '/interview-prep', label: 'AI Interview Simulator', icon: <MessageSquare size={15} /> },
                                ].map(tool => (
                                    <Link
                                        key={tool.to}
                                        to={tool.to}
                                        className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200/70 hover:border-indigo-300 hover:text-indigo-600 text-xs font-bold text-slate-700 transition-all group"
                                    >
                                        <span className="flex items-center gap-2.5">
                                            <span className="text-indigo-600">{tool.icon}</span>
                                            {tool.label}
                                        </span>
                                        <ArrowRight size={14} className="text-slate-400 group-hover:translate-x-0.5 group-hover:text-indigo-600 transition-all" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>

            {/* Continue Reading */}
            {relatedPosts.length > 0 && (
                <div className="bg-slate-50 py-16 border-t border-slate-100">
                    <div className="max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
                        <div className="flex items-end justify-between mb-8 gap-4">
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Continue Reading</h2>
                                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-1">Next guides from the ATSense playbook</p>
                            </div>
                            <Link to="/blogs" className="text-indigo-600 font-extrabold text-xs uppercase tracking-wider hover:underline">
                                View All →
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                            {relatedPosts.map((related, idx) => (
                                <Link
                                    key={related.id}
                                    to={`/blogs/${related.slug || related.id}`}
                                    className="group bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-indigo-200 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
                                >
                                    <div className="h-36 overflow-hidden bg-slate-100">
                                        <img
                                            src={getBlogCoverImage(related, idx + 1)}
                                            alt={related.title}
                                            loading="lazy"
                                            onError={(e) => {
                                                const img = e.currentTarget;
                                                if (img.dataset.fallbackApplied) return;
                                                img.dataset.fallbackApplied = '1';
                                                img.src = getFallbackBlogImage(idx + 1, related.category);
                                            }}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>
                                    <div className="p-6 flex flex-col flex-1">
                                        <div className="flex items-center justify-between gap-2 mb-3">
                                            <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-extrabold uppercase tracking-wider">
                                                {related.category || 'Article'}
                                            </span>
                                            <span className="text-[11px] font-semibold text-slate-400">
                                                {estimateReadMinutes(related.content)} min read
                                            </span>
                                        </div>
                                        <h3 className="text-lg font-black text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors leading-snug line-clamp-2">
                                            {related.title}
                                        </h3>
                                        <p className="text-slate-600 text-xs leading-relaxed line-clamp-2 mb-5 flex-1">{related.excerpt}</p>
                                        <div className="flex items-center gap-1.5 text-indigo-600 font-extrabold text-xs mt-auto">
                                            Read Guide <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BlogDetails;
