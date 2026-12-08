import React from 'react';
import HarvardTemplate from './HarvardTemplate';
import ExecutiveTemplate from './ExecutiveTemplate';
import ModernTechTemplate from './ModernTechTemplate';
import ClassicTemplate from './ClassicTemplate';
import JakesResumeTemplate from './JakesResumeTemplate';
import TechTemplate from './TechTemplate';
import CompactATSTemplate from './CompactATSTemplate';
import MinimalistATSTemplate from './MinimalistATSTemplate';
import CorporateNavyTemplate from './CorporateNavyTemplate';

export interface ATSTemplateMeta {
    id: string;
    shortLabel: string;
    name: string;
    category: 'Executive & Finance' | 'Tech & Engineering' | 'Growth & Marketing' | 'Universal ATS';
    tagline: string;
    badge: string;
    gradient: string;
    component: React.ForwardRefExoticComponent<{ resume: any } & React.RefAttributes<HTMLDivElement>>;
}

export const ATS_TEMPLATES: ATSTemplateMeta[] = [
    {
        id: 'harvard',
        shortLabel: 'Elite',
        name: 'Harvard Classic',
        category: 'Executive & Finance',
        tagline: 'Times serif LaTeX standard — 100% Workday & Taleo proof',
        badge: 'Top Pick · Banking & Consulting',
        gradient: 'from-blue-600 via-indigo-700 to-slate-900',
        component: HarvardTemplate,
    },
    {
        id: 'jake',
        shortLabel: "Jake's CV",
        name: "Jake's Overleaf Standard",
        category: 'Tech & Engineering',
        tagline: 'World #1 software & new-grad single-column LaTeX layout',
        badge: 'Most Popular · SWE & Freshers',
        gradient: 'from-slate-800 via-indigo-900 to-black',
        component: JakesResumeTemplate,
    },
    {
        id: 'executive',
        shortLabel: 'Clean',
        name: 'Executive Sans',
        category: 'Executive & Finance',
        tagline: 'Crisp modern sans-serif hierarchy for directors & leads',
        badge: 'Recruiter Favorite · Leadership',
        gradient: 'from-indigo-600 via-violet-700 to-slate-900',
        component: ExecutiveTemplate,
    },
    {
        id: 'modern',
        shortLabel: 'Modern',
        name: 'Modern Indigo',
        category: 'Tech & Engineering',
        tagline: 'Subtle indigo accents with scannable single-column blocks',
        badge: 'Recommended · FAANG & Product',
        gradient: 'from-indigo-500 via-blue-700 to-slate-900',
        component: ModernTechTemplate,
    },
    {
        id: 'tech',
        shortLabel: 'FAANG Tech',
        name: 'Stack-First Engineering',
        category: 'Tech & Engineering',
        tagline: 'Core skills pinned upfront for rapid technical recruiter scans',
        badge: 'High Conversion · Developers & AI',
        gradient: 'from-cyan-600 via-blue-800 to-slate-950',
        component: TechTemplate,
    },
    {
        id: 'classic',
        shortLabel: 'Finance',
        name: 'Wall Street Consulting',
        category: 'Executive & Finance',
        tagline: 'Traditional 10pt serif format favored by IB, MBB & Big 4',
        badge: 'Strict ATS · Finance & Advisory',
        gradient: 'from-slate-700 via-slate-800 to-zinc-950',
        component: ClassicTemplate,
    },
    {
        id: 'compact',
        shortLabel: '1-Page Pro',
        name: 'Compact High-Density',
        category: 'Universal ATS',
        tagline: 'Tight margins & shaded rules to fit 5–10 years on 1 page',
        badge: '1-Page Fit · Mid to Senior',
        gradient: 'from-emerald-600 via-teal-800 to-slate-950',
        component: CompactATSTemplate,
    },
    {
        id: 'minimal',
        shortLabel: 'Minimal',
        name: 'Swiss Minimalist',
        category: 'Growth & Marketing',
        tagline: 'Left-aligned editorial sans-serif for PM, Ops, HR & Marketing',
        badge: 'Clean Typography · Product & Ops',
        gradient: 'from-teal-600 via-emerald-700 to-slate-900',
        component: MinimalistATSTemplate,
    },
    {
        id: 'corporate',
        shortLabel: 'Corp Navy',
        name: 'Corporate Navy Serif',
        category: 'Executive & Finance',
        tagline: 'Authoritative Georgia + deep navy headers for senior & clinical CVs',
        badge: 'Executive & Healthcare · Legal/Gov',
        gradient: 'from-blue-800 via-indigo-900 to-slate-950',
        component: CorporateNavyTemplate,
    },
];

export function getTemplateMeta(id?: string | null): ATSTemplateMeta {
    const normalized = String(id || '').toLowerCase().trim();
    return ATS_TEMPLATES.find((t) => t.id === normalized) || ATS_TEMPLATES[0];
}

export const ResumeTemplateRenderer = React.forwardRef<
    HTMLDivElement,
    { templateId: string; resume: any }
>(({ templateId, resume }, ref) => {
    const meta = getTemplateMeta(templateId);
    const TemplateComponent = meta.component;
    return <TemplateComponent ref={ref} resume={resume} />;
});

ResumeTemplateRenderer.displayName = 'ResumeTemplateRenderer';
