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
 * 1-Page Pro (Compact High-Density ATS)
 * Engineered with tight 0.4in margins and clean shaded section bars so 5-10+ years fit cleanly on one page.
 */
const CompactATSTemplate = React.forwardRef<HTMLDivElement, { resume: any }>((props, ref) => {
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

    const sectionBar: React.CSSProperties = {
        backgroundColor: '#f1f5f9',
        borderLeft: '3px solid #0f172a',
        padding: '2.5px 8px',
        fontSize: '9.5pt',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.07em',
        color: '#0f172a',
        margin: '8px 0 5px 0',
    };

    const rowStyle: React.CSSProperties = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        gap: '8px',
    };

    return (
        <div
            ref={ref}
            style={{
                fontFamily: 'Arial, Helvetica, sans-serif',
                fontSize: '9.25pt',
                lineHeight: 1.32,
                color: '#111827',
                backgroundColor: '#ffffff',
                padding: '0.4in 0.48in',
                maxWidth: '850px',
                margin: '0 auto',
                minHeight: '1056px',
                boxSizing: 'border-box',
            }}
        >
            {/* Compact Header */}
            <header style={{ borderBottom: '1.5px solid #0f172a', paddingBottom: '6px', marginBottom: '6px' }}>
                <h1 style={{ fontSize: '18pt', fontWeight: 800, margin: '0 0 3px 0', letterSpacing: '-0.01em', color: '#0f172a' }}>
                    {personalInfo.fullName || 'YOUR NAME'}
                </h1>
                {contacts.length > 0 && (
                    <p style={{ fontSize: '8.75pt', color: '#374151', margin: 0 }}>
                        {contacts.join('  •  ')}
                    </p>
                )}
            </header>

            {/* Summary */}
            {summary && (
                <section>
                    <div style={sectionBar}>Profile Summary</div>
                    <p style={{ margin: '0 0 4px 0', color: '#1f2937' }}>{summary}</p>
                </section>
            )}

            {/* Skills */}
            {skillData.items.length > 0 && (
                <section>
                    <div style={sectionBar}>Core Competencies &amp; Skills</div>
                    {skillData.grouped ? (
                        <div>
                            {skillData.items.map((item, idx) => (
                                <p key={idx} style={{ margin: '0 0 2px 0' }}>
                                    {item.label ? <strong style={{ color: '#0f172a' }}>{item.label}: </strong> : null}
                                    {item.text}
                                </p>
                            ))}
                        </div>
                    ) : (
                        <p style={{ margin: 0 }}>{skillData.items[0].text}</p>
                    )}
                </section>
            )}

            {/* Experience */}
            {experience.length > 0 && (
                <section>
                    <div style={sectionBar}>Professional Experience</div>
                    {experience.map((exp: any, idx: number) => (
                        <div key={idx} style={{ marginBottom: '6px' }}>
                            <div style={rowStyle}>
                                <span>
                                    <strong style={{ color: '#0f172a' }}>{exp.title || exp.jobTitle || 'Position'}</strong>
                                    {exp.company ? <span style={{ color: '#374151' }}> — {exp.company}</span> : null}
                                    {exp.location ? <span style={{ color: '#6b7280', fontSize: '8.75pt' }}> ({exp.location})</span> : null}
                                </span>
                                <span style={{ fontWeight: 700, fontSize: '8.75pt', color: '#374151', whiteSpace: 'nowrap' }}>
                                    {formatDateRange(exp.startDate, exp.endDate)}
                                </span>
                            </div>
                            <SafeBullets
                                bullets={cleanBullets(exp.description, exp.responsibilities)}
                                bulletChar="▪"
                                bulletColor="#334155"
                                textColor="#1f2937"
                                itemStyle={{ margin: '0 0 1.5px 1.15em', textIndent: '-1.15em' }}
                            />
                        </div>
                    ))}
                </section>
            )}

            {/* Projects */}
            {projects.length > 0 && (
                <section>
                    <div style={sectionBar}>Key Projects</div>
                    {projects.map((proj: any, idx: number) => (
                        <div key={idx} style={{ marginBottom: '5px' }}>
                            <div style={rowStyle}>
                                <strong style={{ color: '#0f172a' }}>{proj.name || 'Project'}</strong>
                                <span style={{ fontSize: '8.75pt', color: '#4b5563', whiteSpace: 'nowrap' }}>
                                    {proj.date || ''}
                                </span>
                            </div>
                            <SafeBullets
                                bullets={cleanBullets(proj.description)}
                                bulletChar="▪"
                                bulletColor="#334155"
                                textColor="#1f2937"
                                itemStyle={{ margin: '0 0 1.5px 1.15em', textIndent: '-1.15em' }}
                            />
                        </div>
                    ))}
                </section>
            )}

            {/* Education */}
            {education.length > 0 && (
                <section>
                    <div style={sectionBar}>Education</div>
                    {education.map((edu: any, idx: number) => (
                        <div key={idx} style={{ ...rowStyle, marginBottom: '3px' }}>
                            <span>
                                <strong style={{ color: '#0f172a' }}>{formatDegree(edu)}</strong>
                                {edu.institution ? `, ${edu.institution}` : ''}
                                {edu.location ? ` (${edu.location})` : ''}
                            </span>
                            <span style={{ fontSize: '8.75pt', color: '#374151', fontWeight: 600, whiteSpace: 'nowrap' }}>
                                {formatDateRange(edu.startDate, edu.endDate, edu.year)}
                            </span>
                        </div>
                    ))}
                </section>
            )}

            {/* Certifications */}
            {certifications.length > 0 && (
                <section>
                    <div style={sectionBar}>Certifications</div>
                    {certifications.map((cert: any, idx: number) => (
                        <div key={idx} style={{ ...rowStyle, marginBottom: '2px' }}>
                            <span>
                                <strong>{cert.name || cert.title || 'Certification'}</strong>
                                {cert.issuer ? ` — ${cert.issuer}` : ''}
                            </span>
                            <span style={{ fontSize: '8.75pt', color: '#4b5563', whiteSpace: 'nowrap' }}>
                                {cert.date || cert.year || ''}
                            </span>
                        </div>
                    ))}
                </section>
            )}

            {/* Languages */}
            {langList.length > 0 && (
                <section>
                    <div style={sectionBar}>Languages</div>
                    <p style={{ margin: 0 }}>{langList.join(' • ')}</p>
                </section>
            )}
        </div>
    );
});

CompactATSTemplate.displayName = 'CompactATSTemplate';

export default CompactATSTemplate;
