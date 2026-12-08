/**
 * Curated career, tech, workspace, and interview Unsplash photos grouped by blog category.
 */
const CATEGORY_IMAGE_POOLS: Record<string, string[]> = {
    'ATS Tips': [
        'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1000&q=80',
        'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1000&q=80',
        'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1000&q=80',
    ],
    'Resume Writing': [
        'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1000&q=80',
        'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=1000&q=80',
        'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1000&q=80',
    ],
    'LinkedIn': [
        'https://images.unsplash.com/photo-1611944212129-29977ae1398c?w=1000&q=80',
        'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&q=80',
        'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1000&q=80',
    ],
    'Cover Letters': [
        'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1000&q=80',
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&q=80',
        'https://images.unsplash.com/photo-1542626991-cbc4e32524cc?w=1000&q=80',
    ],
    'Job Search': [
        'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&q=80',
        'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000&q=80',
        'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1000&q=80',
    ],
    'Interview Prep': [
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1000&q=80',
        'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1000&q=80',
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=1000&q=80',
    ],
};

export const DEFAULT_BLOG_IMAGES: string[] = [
    'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1000&q=80',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&q=80',
    'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=1000&q=80',
    'https://images.unsplash.com/photo-1542626991-cbc4e32524cc?w=1000&q=80',
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1000&q=80',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1000&q=80',
    'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1000&q=80',
    'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000&q=80',
    'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1000&q=80',
];

function hashKey(input: string): number {
    let hash = 0;
    for (let i = 0; i < input.length; i++) {
        hash = ((hash << 5) - hash + input.charCodeAt(i)) | 0;
    }
    return Math.abs(hash);
}

/**
 * Return the post's cover image or a deterministic topic-relevant fallback photo.
 */
export function getBlogCoverImage(post: { cover_image?: string | null; category?: string | null; slug?: string | null; title?: string | null; id?: number | string }, idx = 0): string {
    if (post.cover_image && post.cover_image.trim()) {
        return post.cover_image;
    }
    const pool = (post.category && CATEGORY_IMAGE_POOLS[post.category]) || DEFAULT_BLOG_IMAGES;
    const seed = `${post.slug || post.title || post.id || ''}-${idx}`;
    return pool[hashKey(seed) % pool.length];
}

const FALLBACK_GRADIENTS: Array<[string, string, string]> = [
    ['#312E81', '#4F46E5', '#06B6D4'],
    ['#0F172A', '#3730A3', '#8B5CF6'],
    ['#1E1B4B', '#2563EB', '#34D399'],
    ['#1E293B', '#4338CA', '#EC4899'],
    ['#0F172A', '#0284C7', '#6366F1'],
    ['#3B0764', '#6D28D9', '#38BDF8'],
];

/**
 * Self-contained local SVG fallback if a remote cover image is blocked or fails to load.
 */
export function getFallbackBlogImage(idx = 0, category?: string | null): string {
    const [c1, c2, c3] = FALLBACK_GRADIENTS[Math.abs(idx) % FALLBACK_GRADIENTS.length];
    const safeLabel = (category || 'ATSense Playbook')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="55%" stop-color="${c2}"/>
      <stop offset="100%" stop-color="${c3}"/>
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <circle cx="980" cy="140" r="220" fill="rgba(255,255,255,0.08)"/>
  <circle cx="200" cy="520" r="180" fill="rgba(255,255,255,0.06)"/>
  <g transform="translate(100,210)">
    <rect x="0" y="0" width="68" height="68" rx="18" fill="rgba(15,23,42,0.55)" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>
    <path d="M34 15L17 51H25.5L36.5 25L34 15Z" fill="#38BDF8"/>
    <path d="M34 15L42.5 51H51L37.8 21.3C36.6 18.2 35.4 16.2 34 15Z" fill="#E0E7FF"/>
    <path d="M20.5 41.5C27.5 37.6 38.8 35.6 48 37" stroke="#34D399" stroke-width="4" stroke-linecap="round" fill="none"/>
    <text x="92" y="34" fill="#FFFFFF" font-family="Inter,system-ui,-apple-system,sans-serif" font-size="38" font-weight="800" letter-spacing="-0.5">ATSense Career Playbook</text>
    <text x="92" y="72" fill="rgba(255,255,255,0.82)" font-family="Inter,system-ui,-apple-system,sans-serif" font-size="22" font-weight="600">${safeLabel} · 2026 Guide</text>
  </g>
</svg>`;

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/**
 * Estimate reading time in minutes from HTML or plain text blog content.
 */
export function estimateReadMinutes(htmlContent?: string): number {
    if (!htmlContent) return 4;
    const text = htmlContent.replace(/<[^>]+>/g, ' ').trim();
    const words = text ? text.split(/\s+/).length : 0;
    return Math.max(3, Math.ceil(words / 200));
}

export function formatBlogDate(dateInput?: string): string {
    if (!dateInput) return 'Recently updated';
    return new Date(dateInput).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });
}
