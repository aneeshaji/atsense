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
 * Jake's CV — Single-column LaTeX/Overleaf ATS engineering standard.
 * Clean serif hierarchy, right-aligned dates, italic org lines, Projects + Skills prioritized cleanly.
 */
const JakesResumeTemplate = React.forwardRef<HTMLDivElement, { resume: any }>((props, ref) => {
    const { resume } = props;
    const {
        personalInfo = {},
        summary,
        education = [],
        experience = [],
        projects = [],
        skills = [],
        certifications = [],
        languages = [],
    } = resume || {};

    const contacts = formatContactLine(personalInfo);
    const skillData = normalizeSkills(skills);
    const langList = Array.isArray(languages) ? languages.map(formatLanguageEntry).filter(Boolean) : [];

    const sectionHeadingStyle: React.CSSProperties = {
        fontSize: '11pt',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        color: '#000000',
        borderBottom: '0.75pt solid #000000',
        paddingBottom: '1px',
        margin: '10px 0 5px 0',
    };

    const rowStyle: React.CSSProperties = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        gap: '10px',
    };

    return (
        <div
            ref={ref}
            style={{
                fontFamily: '"Computer Modern", "Times New Roman", Georgia, serif',
                fontSize: '10pt',
                lineHeight: 1.32,
                color: '#000000',
                backgroundColor: '#ffffff',
                padding: '0.45in 0.55in',
                maxWidth: '850px',
                margin: '0 auto',
                minHeight: '1056px',
                boxSizing: 'border-box',
            }}
        >
            {/* Header */}
            <header style={{ textAlign: 'center', marginBottom: '8px' }}>
                <h1 style={{ fontSize: '21pt', fontWeight: 700, margin: '0 0 3px 0', letterSpacing: '0.01em' }}>
                    {personalInfo.fullName || 'Your Name'}
                </h1>
                {contacts.length > 0 && (
                    <p style={{ fontSize: '9.5pt', margin: 0, color: '#111111' }}>
                        {contacts.join('  |  ')}
                    </p>
                )}
            </header>

            {/* Summary */}
            {summary && (
                <section style={{ marginBottom: '6px' }}>
                    <div style={sectionHeadingStyle}>Summary</div>
                    <p style={{ margin: '0 0 4px 0', textAlign: 'left' }}>{summary}</p>
                </section>
            )}

            {/* Education (classic Jake's puts Education near top or Experience; both are clean single-column) */}
            {education.length > 0 && (
                <section style={{ marginBottom: '6px' }}>
                    <div style={sectionHeadingStyle}>Education</div>
                    {education.map((edu: any, idx: number) => (
                        <div key={idx} style={{ marginBottom: '5px' }}>
                            <div style={rowStyle}>
                                <span style={{ fontWeight: 700 }}>{edu.institution || 'University'}</span>
                                <span style={{ fontSize: '9.5pt', whiteSpace: 'nowrap' }}>{edu.location || ''}</span>
                            </div>
                            <div style={rowStyle}>
                                <span style={{ fontStyle: 'italic' }}>
                                    {formatDegree(edu)}
                                    {edu.gpa ? ` • GPA: ${edu.gpa}` : ''}
                                </span>
                                <span style={{ fontStyle: 'italic', fontSize: '9.5pt', whiteSpace: 'nowrap' }}>
                                    {formatDateRange(edu.startDate, edu.endDate, edu.year)}
                                </span>
                            </div>
                        </div>
                    ))}
                </section>
            )}

            {/* Experience */}
            {experience.length > 0 && (
                <section style={{ marginBottom: '6px' }}>
                    <div style={sectionHeadingStyle}>Experience</div>
                    {experience.map((exp: any, idx: number) => (
                        <div key={idx} style={{ marginBottom: '7px' }}>
                            <div style={rowStyle}>
                                <span style={{ fontWeight: 700 }}>{exp.title || exp.jobTitle || 'Role Title'}</span>
                                <span style={{ fontSize: '9.5pt', whiteSpace: 'nowrap' }}>
                                    {formatDateRange(exp.startDate, exp.endDate)}
                                </span>
                            </div>
                            <div style={rowStyle}>
                                <span style={{ fontStyle: 'italic' }}>{exp.company || 'Company Name'}</span>
                                <span style={{ fontStyle: 'italic', fontSize: '9.5pt', whiteSpace: 'nowrap' }}>
                                    {exp.location || ''}
                                </span>
                            </div>
                            <SafeBullets
                                bullets={cleanBullets(exp.description, exp.responsibilities)}
                                textColor="#000000"
                            />
                        </div>
                    ))}
                </section>
            )}

            {/* Projects */}
            {projects.length > 0 && (
                <section style={{ marginBottom: '6px' }}>
                    <div style={sectionHeadingStyle}>Projects</div>
                    {projects.map((proj: any, idx: number) => (
                        <div key={idx} style={{ marginBottom: '6px' }}>
                            <div style={rowStyle}>
                                <span>
                                    <strong style={{ fontWeight: 700 }}>{proj.name || 'Project'}</strong>
                                    {proj.link ? <span style={{ fontStyle: 'italic' }}> | {proj.link}</span> : null}
                                </span>
                                <span style={{ fontSize: '9.5pt', whiteSpace: 'nowrap' }}>{proj.date || ''}</span>
                            </div>
                            <SafeBullets bullets={cleanBullets(proj.description)} textColor="#000000" />
                        </div>
                    ))}
                </section>
            )}

            {/* Technical Skills */}
            {skillData.items.length > 0 && (
                <section style={{ marginBottom: '6px' }}>
                    <div style={sectionHeadingStyle}>Technical Skills</div>
                    {skillData.grouped ? (
                        <div>
                            {skillData.items.map((item, idx) => (
                                <p key={idx} style={{ margin: '0 0 2px 0' }}>
                                    {item.label ? <strong>{item.label}: </strong> : null}
                                    {item.text}
                                </p>
                            ))}
                        </div>
                    ) : (
                        <p style={{ margin: 0 }}>{skillData.items[0].text}</p>
                    )}
                </section>
            )}

            {/* Certifications */}
            {certifications.length > 0 && (
                <section style={{ marginBottom: '6px' }}>
                    <div style={sectionHeadingStyle}>Certifications</div>
                    {certifications.map((cert: any, idx: number) => (
                        <div key={idx} style={{ ...rowStyle, marginBottom: '2px' }}>
                            <span>
                                <strong>{cert.name || cert.title || 'Certification'}</strong>
                                {cert.issuer ? ` — ${cert.issuer}` : ''}
                            </span>
                            <span style={{ fontSize: '9.5pt', whiteSpace: 'nowrap' }}>
                                {cert.date || cert.year || ''}
                            </span>
                        </div>
                    ))}
                </section>
            )}

            {/* Languages */}
            {langList.length > 0 && (
                <section>
                    <div style={sectionHeadingStyle}>Languages</div>
                    <p style={{ margin: 0 }}>{langList.join(', ')}</p>
                </section>
            )}
        </div>
    );
});

JakesResumeTemplate.displayName = 'JakesResumeTemplate';

export default JakesResumeTemplate;
