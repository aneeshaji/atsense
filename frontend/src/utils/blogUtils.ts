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
