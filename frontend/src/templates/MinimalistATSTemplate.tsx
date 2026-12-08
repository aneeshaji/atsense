import React from 'react';
import {
    cleanBullets,
    formatContactLine,
    formatDateRange,
    formatDegree,
    formatLanguageEntry,
    normalizeSkills,
    SafeBullets,
} from './atsHelpers';

/**
 * Minimalist Swiss ATS — Left-aligned modern sans-serif layout with crisp teal/slate rules.
 * Ideal for Product Managers, Operations, HR, and Business Analysts.
 */
const MinimalistATSTemplate = React.forwardRef<HTMLDivElement, { resume: any }>((props, ref) => {
    const { resume } = props;
    const {
        personalInfo = {},
        summary,
        experience = [],
        projects = [],
        skills = [],
        education = [],
        certifications = [],
        languages = [],
    } = resume || {};

    const contacts = formatContactLine(personalInfo);
    const skillData = normalizeSkills(skills);
    const langList = Array.isArray(languages) ? languages.map(formatLanguageEntry).filter(Boolean) : [];

    const accent = '#0f766e'; // Refined deep teal-700 (prints crisply in B&W too)

    const sectionTitleStyle: React.CSSProperties = {
        fontSize: '9.5pt',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.12em',
        color: accent,
        borderBottom: '1px solid #e2e8f0',
        paddingBottom: '3px',
        margin: '12px 0 6px 0',
    };

    const rowStyle: React.CSSProperties = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        gap: '12px',
    };

    return (
        <div
            ref={ref}
            style={{
                fontFamily: '"Calibri", "Inter", "Helvetica Neue", Arial, sans-serif',
                fontSize: '10pt',
                lineHeight: 1.42,
                color: '#1e293b',
                backgroundColor: '#ffffff',
                padding: '0.52in 0.6in',
                maxWidth: '850px',
                margin: '0 auto',
                minHeight: '1056px',
                boxSizing: 'border-box',
            }}
        >
            {/* Left-aligned clean editorial header */}
            <header style={{ marginBottom: '10px' }}>
                <h1 style={{ fontSize: '23pt', fontWeight: 700, color: '#0f172a', margin: '0 0 4px 0', letterSpacing: '-0.02em' }}>
                    {personalInfo.fullName || 'Your Name'}
                </h1>
                {contacts.length > 0 && (
                    <p style={{ fontSize: '9.25pt', color: '#475569', margin: 0 }}>
                        {contacts.join('  |  ')}
                    </p>
                )}
            </header>

            {/* Summary */}
            {summary && (
                <section>
                    <div style={sectionTitleStyle}>Summary</div>
                    <p style={{ margin: '0 0 4px 0', color: '#334155' }}>{summary}</p>
                </section>
            )}

            {/* Experience */}
            {experience.length > 0 && (
                <section>
                    <div style={sectionTitleStyle}>Experience</div>
                    {experience.map((exp: any, idx: number) => (
                        <div key={idx} style={{ marginBottom: '9px' }}>
                            <div style={rowStyle}>
                                <strong style={{ fontSize: '10.5pt', color: '#0f172a' }}>
                                    {exp.title || exp.jobTitle || 'Role Title'}
                                </strong>
                                <span style={{ fontSize: '9pt', color: '#64748b', fontWeight: 600, whiteSpace: 'nowrap' }}>
                                    {formatDateRange(exp.startDate, exp.endDate)}
                                </span>
                            </div>
                            <div style={{ fontSize: '9.5pt', color: '#475569', fontWeight: 600, marginBottom: '2px' }}>
                                {exp.company || 'Company'}
                                {exp.location ? ` · ${exp.location}` : ''}
                            </div>
                            <SafeBullets
                                bullets={cleanBullets(exp.description, exp.responsibilities)}
                                bulletChar="•"
                                bulletColor={accent}
                                textColor="#334155"
                            />
                        </div>
                    ))}
                </section>
            )}

            {/* Projects */}
            {projects.length > 0 && (
                <section>
                    <div style={sectionTitleStyle}>Selected Projects</div>
                    {projects.map((proj: any, idx: number) => (
                        <div key={idx} style={{ marginBottom: '7px' }}>
                            <div style={rowStyle}>
                                <strong style={{ color: '#0f172a' }}>{proj.name || 'Project'}</strong>
                                <span style={{ fontSize: '9pt', color: '#64748b', whiteSpace: 'nowrap' }}>{proj.date || ''}</span>
                            </div>
                            <SafeBullets
                                bullets={cleanBullets(proj.description)}
                                bulletChar="•"
                                bulletColor={accent}
                                textColor="#334155"
                            />
                        </div>
                    ))}
                </section>
            )}

            {/* Skills */}
            {skillData.items.length > 0 && (
                <section>
                    <div style={sectionTitleStyle}>Skills</div>
                    {skillData.grouped ? (
                        <div>
                            {skillData.items.map((item, idx) => (
                                <p key={idx} style={{ margin: '0 0 3px 0', color: '#334155' }}>
                                    {item.label ? <strong style={{ color: '#0f172a' }}>{item.label}: </strong> : null}
                                    {item.text}
                                </p>
                            ))}
                        </div>
                    ) : (
                        <p style={{ margin: 0, color: '#334155' }}>{skillData.items[0].text}</p>
                    )}
                </section>
            )}

            {/* Education */}
            {education.length > 0 && (
                <section>
                    <div style={sectionTitleStyle}>Education</div>
                    {education.map((edu: any, idx: number) => (
                        <div key={idx} style={{ marginBottom: '5px' }}>
                            <div style={rowStyle}>
                                <strong style={{ color: '#0f172a' }}>{formatDegree(edu)}</strong>
                                <span style={{ fontSize: '9pt', color: '#64748b', fontWeight: 600, whiteSpace: 'nowrap' }}>
                                    {formatDateRange(edu.startDate, edu.endDate, edu.year)}
                                </span>
                            </div>
                            <div style={{ fontSize: '9.5pt', color: '#475569' }}>
                                {edu.institution || 'Institution'}
                                {edu.location ? ` · ${edu.location}` : ''}
                            </div>
                        </div>
                    ))}
                </section>
            )}

            {/* Certifications */}
            {certifications.length > 0 && (
                <section>
                    <div style={sectionTitleStyle}>Certifications</div>
                    {certifications.map((cert: any, idx: number) => (
                        <div key={idx} style={{ ...rowStyle, marginBottom: '3px' }}>
                            <span>
                                <strong style={{ color: '#0f172a' }}>{cert.name || cert.title || 'Certification'}</strong>
                                {cert.issuer ? ` — ${cert.issuer}` : ''}
                            </span>
                            <span style={{ fontSize: '9pt', color: '#64748b', whiteSpace: 'nowrap' }}>
                                {cert.date || cert.year || ''}
                            </span>
                        </div>
                    ))}
                </section>
            )}

            {/* Languages */}
            {langList.length > 0 && (
                <section>
                    <div style={sectionTitleStyle}>Languages</div>
                    <p style={{ margin: 0, color: '#334155' }}>{langList.join(', ')}</p>
                </section>
            )}
        </div>
    );
});

MinimalistATSTemplate.displayName = 'MinimalistATSTemplate';

export default MinimalistATSTemplate;
