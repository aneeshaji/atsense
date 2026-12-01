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

/**
 * Fallback URL if a remote cover image fails to load.
 */
export function getFallbackBlogImage(idx = 0): string {
    return DEFAULT_BLOG_IMAGES[idx % DEFAULT_BLOG_IMAGES.length];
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
