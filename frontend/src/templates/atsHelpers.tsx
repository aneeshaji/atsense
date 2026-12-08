import React from 'react';

export function cleanBullets(description?: string, responsibilities?: string[]): string[] {
    let raw = description || '';
    if (!raw.trim() && Array.isArray(responsibilities) && responsibilities.length > 0) {
        raw = responsibilities.join('\n');
    }
    return raw
        .split('\n')
        .map((line) => line.replace(/^[•\-\*]\s*/, '').trim())
        .filter(Boolean);
}

export function normalizeSkills(skills?: string[]): { grouped: boolean; items: Array<{ label?: string; text: string }> } {
    if (!Array.isArray(skills) || skills.length === 0) {
        return { grouped: false, items: [] };
    }
    const lines = skills.map((s) => String(s || '').trim()).filter(Boolean);
    if (lines.length === 0) {
        return { grouped: false, items: [] };
    }
    const grouped = lines.some((l) => l.includes(':'));
    if (!grouped) {
        return { grouped: false, items: [{ text: lines.join(' • ') }] };
    }
    return {
        grouped: true,
        items: lines.map((line) => {
            const colon = line.indexOf(':');
            if (colon === -1) return { text: line };
            return {
                label: line.substring(0, colon).trim(),
                text: line.substring(colon + 1).trim(),
            };
        }),
    };
}

export function formatContactLine(personalInfo: any): string[] {
    if (!personalInfo) return [];
    return [
        personalInfo.phone,
        personalInfo.email,
        personalInfo.location,
        personalInfo.linkedin,
        personalInfo.github,
        personalInfo.portfolio,
    ]
        .map((v) => String(v || '').trim())
        .filter(Boolean);
}

export function formatDateRange(start?: string, end?: string, fallbackYear?: string): string {
    const s = String(start || '').trim();
    const e = String(end || '').trim();
    if (s && e) return `${s} – ${e}`;
    if (s) return `${s} – Present`;
    if (e) return e;
    return String(fallbackYear || '').trim();
}

export function formatDegree(edu: any): string {
    const degree = String(edu?.degree || '').trim();
    const field = String(edu?.fieldOfStudy || '').trim();
    if (degree && field) return `${degree} in ${field}`;
    return degree || field || 'Degree';
}

export function formatLanguageEntry(lang: any): string {
    if (typeof lang === 'string') return lang.trim();
    const name = String(lang?.name || lang?.language || '').trim();
    const level = String(lang?.level || lang?.proficiency || '').trim();
    if (!name) return '';
    return level ? `${name} (${level})` : name;
}

export const SafeBullets: React.FC<{
    bullets: string[];
    bulletChar?: string;
    bulletColor?: string;
    textColor?: string;
    itemStyle?: React.CSSProperties;
    listStyle?: React.CSSProperties;
}> = ({ bullets, bulletChar = '•', bulletColor, textColor = '#111827', itemStyle, listStyle }) => {
    if (bullets.length === 0) return null;
    return (
        <ul style={{ listStyle: 'none', margin: '3px 0 0 0', padding: 0, ...listStyle }}>
            {bullets.map((line, idx) => (
                <li
                    key={idx}
                    style={{
                        margin: '0 0 2px 1.25em',
                        textIndent: '-1.25em',
                        color: textColor,
                        ...itemStyle,
                    }}
                >
                    <span style={{ color: bulletColor || textColor, fontWeight: 700 }}>{bulletChar}&ensp;</span>
                    {line}
                </li>
            ))}
        </ul>
    );
};
