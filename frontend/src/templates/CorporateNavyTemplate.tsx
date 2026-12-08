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
 * Corporate Navy — Authoritative Georgia serif with deep navy headings.
 * Favored for Senior Managers, Healthcare, Legal, Academic & Public Sector ATS portals.
 */
const CorporateNavyTemplate = React.forwardRef<HTMLDivElement, { resume: any }>((props, ref) => {
    const { resume } = props;
    const {
        personalInfo = {},
        summary,
        skills = [],
        experience = [],
        projects = [],
        education = [],
        certifications = [],
        languages = [],
    } = resume || {};

    const contacts = formatContactLine(personalInfo);
    const skillData = normalizeSkills(skills);
    const langList = Array.isArray(languages) ? languages.map(formatLanguageEntry).filter(Boolean) : [];

    const navy = '#1e3a8a';

    const sectionTitleStyle: React.CSSProperties = {
        fontSize: '10.5pt',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        color: navy,
        borderBottom: `1.5px solid ${navy}`,
        paddingBottom: '2px',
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
                fontFamily: '"Georgia", "Times New Roman", Times, serif',
                fontSize: '10pt',
                lineHeight: 1.4,
                color: '#111827',
                backgroundColor: '#ffffff',
                padding: '0.55in 0.6in',
                maxWidth: '850px',
                margin: '0 auto',
                minHeight: '1056px',
                boxSizing: 'border-box',
            }}
        >
            {/* Header */}
            <header style={{ borderBottom: `3px solid ${navy}`, paddingBottom: '8px', marginBottom: '10px' }}>
                <h1 style={{ fontSize: '21pt', fontWeight: 700, color: navy, margin: '0 0 4px 0', letterSpacing: '0.02em' }}>
                    {personalInfo.fullName || 'Your Name'}
                </h1>
                {contacts.length > 0 && (
                    <p style={{ fontSize: '9.5pt', color: '#374151', margin: 0 }}>
                        {contacts.join('  |  ')}
                    </p>
                )}
            </header>

            {/* Executive Profile */}
            {summary && (
                <section>
                    <div style={sectionTitleStyle}>Executive Profile</div>
                    <p style={{ margin: '0 0 4px 0', color: '#1f2937' }}>{summary}</p>
                </section>
            )}

            {/* Core Areas of Expertise */}
            {skillData.items.length > 0 && (
                <section>
                    <div style={sectionTitleStyle}>Areas of Expertise</div>
                    {skillData.grouped ? (
                        <div>
                            {skillData.items.map((item, idx) => (
                                <p key={idx} style={{ margin: '0 0 3px 0' }}>
                                    {item.label ? <strong style={{ color: navy }}>{item.label}: </strong> : null}
                                    {item.text}
                                </p>
                            ))}
                        </div>
                    ) : (
                        <p style={{ margin: 0 }}>{skillData.items[0].text}</p>
                    )}
                </section>
            )}

            {/* Professional Experience */}
            {experience.length > 0 && (
                <section>
                    <div style={sectionTitleStyle}>Professional Experience</div>
                    {experience.map((exp: any, idx: number) => (
                        <div key={idx} style={{ marginBottom: '9px' }}>
                            <div style={rowStyle}>
                                <strong style={{ fontSize: '10.5pt', color: '#0f172a' }}>
                                    {exp.title || exp.jobTitle || 'Position'}
                                </strong>
                                <span style={{ fontSize: '9.25pt', fontWeight: 700, color: navy, whiteSpace: 'nowrap' }}>
                                    {formatDateRange(exp.startDate, exp.endDate)}
                                </span>
                            </div>
                            <div style={{ fontStyle: 'italic', color: '#374151', marginBottom: '3px' }}>
                                {exp.company || 'Organization'}
                                {exp.location ? ` — ${exp.location}` : ''}
                            </div>
                            <SafeBullets
                                bullets={cleanBullets(exp.description, exp.responsibilities)}
                                bulletChar="•"
                                bulletColor={navy}
                                textColor="#1f2937"
                            />
                        </div>
                    ))}
                </section>
            )}

            {/* Key Initiatives / Projects */}
            {projects.length > 0 && (
                <section>
                    <div style={sectionTitleStyle}>Key Initiatives &amp; Projects</div>
                    {projects.map((proj: any, idx: number) => (
                        <div key={idx} style={{ marginBottom: '7px' }}>
                            <div style={rowStyle}>
                                <strong style={{ color: '#0f172a' }}>{proj.name || 'Initiative'}</strong>
                                <span style={{ fontSize: '9.25pt', color: navy, whiteSpace: 'nowrap' }}>{proj.date || ''}</span>
                            </div>
                            <SafeBullets
                                bullets={cleanBullets(proj.description)}
                                bulletChar="•"
                                bulletColor={navy}
                                textColor="#1f2937"
                            />
                        </div>
                    ))}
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
                                <span style={{ fontSize: '9.25pt', fontWeight: 700, color: navy, whiteSpace: 'nowrap' }}>
                                    {formatDateRange(edu.startDate, edu.endDate, edu.year)}
                                </span>
                            </div>
                            <div style={{ fontStyle: 'italic', color: '#374151' }}>
                                {edu.institution || 'University'}
                                {edu.location ? `, ${edu.location}` : ''}
                            </div>
                        </div>
                    ))}
                </section>
            )}

            {/* Licenses & Certifications */}
            {certifications.length > 0 && (
                <section>
                    <div style={sectionTitleStyle}>Licenses &amp; Certifications</div>
                    {certifications.map((cert: any, idx: number) => (
                        <div key={idx} style={{ ...rowStyle, marginBottom: '3px' }}>
                            <span>
                                <strong>{cert.name || cert.title || 'Certification'}</strong>
                                {cert.issuer ? ` — ${cert.issuer}` : ''}
                            </span>
                            <span style={{ fontSize: '9.25pt', color: navy, whiteSpace: 'nowrap' }}>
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
                    <p style={{ margin: 0 }}>{langList.join(', ')}</p>
                </section>
            )}
        </div>
    );
});

CorporateNavyTemplate.displayName = 'CorporateNavyTemplate';

export default CorporateNavyTemplate;
