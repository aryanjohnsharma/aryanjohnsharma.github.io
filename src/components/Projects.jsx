import { motion } from 'framer-motion';
import { PikaIcon } from '@pikaicons/react';
import { ExternalLinkSquareIcon } from '@pikaicons/core-free';
import PageWrapper from './PageWrapper';
import BrandIcon from './BrandIcon';
import { projectsData } from '../data/projects';
import useIsMobile from '../hooks/useIsMobile';
import { playSound } from '../utils/playPressSound';

const Projects = () => {
    const isMobile = useIsMobile();

    return (
        <PageWrapper>
            <div style={{ paddingTop: isMobile ? '78px' : '96px' }} />
            <div className="pattern-separator" />

            {/* Header Panel */}
            <div
                className="panel"
                style={{
                    padding: '2rem 1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                    borderBottom: '1px solid var(--border-line)',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <h1
                        style={{
                            fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                            color: 'var(--text-primary)',
                            letterSpacing: '-0.03em',
                            fontWeight: 700,
                        }}
                    >
                        Projects.
                    </h1>
                    <span
                        style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.72rem',
                            letterSpacing: '1.5px',
                            textTransform: 'uppercase',
                            color: 'var(--text-muted)',
                        }}
                    >
                        {'//'} {projectsData.length} shipped &amp; counting
                    </span>
                </div>
                <p
                    style={{
                        maxWidth: '600px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: isMobile ? '0.85rem' : '0.95rem',
                        color: 'var(--text-body)',
                        lineHeight: 1.6,
                    }}
                >
                    Apps and tools I&apos;ve actually shipped <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{'//'}</span> mostly local-first, zero bloat, built to solve real problems.
                </p>
            </div>

            {/* Project Cards */}
            <div
                className="panel"
                style={{
                    padding: isMobile ? '1rem' : '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.5rem',
                }}
            >
                {projectsData.map((project, index) => (
                    <motion.article
                        key={project.id}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.08 }}
                        className="project-card"
                    >
                        {/* Screenshot Frame */}
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => playSound('link')}
                            className="project-screenshot-link"
                            aria-label={`Open ${project.name} live app`}
                        >
                            <div className="project-window-bar">
                                <span className="project-window-dots" aria-hidden="true">
                                    <i />
                                    <i />
                                    <i />
                                </span>
                                <span className="project-window-url">
                                    {project.liveUrl.replace(/^https?:\/\//, '')}
                                </span>
                                <span className="project-status-badge">{project.status}</span>
                            </div>
                            <div className="project-screenshot-wrap">
                                <img
                                    src={project.screenshot}
                                    alt={project.screenshotAlt}
                                    loading={index === 0 ? 'eager' : 'lazy'}
                                    className="project-screenshot"
                                />
                            </div>
                        </a>

                        {/* Details */}
                        <div className="project-body">
                            <div className="project-header">
                                <div>
                                    <h2 className="project-title">{project.name}</h2>
                                    <p className="project-tagline">{project.tagline}</p>
                                </div>
                                <span className="project-meta">
                                    {project.category} · {project.year}
                                </span>
                            </div>

                            <p className="project-desc">{project.description}</p>

                            {project.highlights?.length > 0 && (
                                <ul className="project-highlights">
                                    {project.highlights.map((item) => (
                                        <li key={item}>
                                            <span className="project-bullet" aria-hidden="true" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}

                            {/* Stack Chips */}
                            <div className="project-stack" aria-label={`${project.name} tech stack`}>
                                {project.stack.map((tech) => (
                                    <span key={tech.label} className="project-stack-chip">
                                        <BrandIcon name={tech.icon} size={13} color="var(--accent)" />
                                        <span>{tech.label}</span>
                                    </span>
                                ))}
                            </div>

                            {/* Actions */}
                            <div className="project-actions">
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-primary"
                                    onClick={() => playSound('link')}
                                >
                                    Live App
                                    <PikaIcon icon={ExternalLinkSquareIcon} size={14} aria-hidden="true" />
                                </a>
                                <a
                                    href={project.repoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-secondary"
                                    onClick={() => playSound('link')}
                                >
                                    <BrandIcon name="github" size={14} color="currentColor" />
                                    Source Code
                                </a>
                            </div>
                        </div>
                    </motion.article>
                ))}

                {/* Upcoming slot */}
                <div className="project-more-bar">
                    <span>More shipped apps landing here soon</span>
                    <a
                        href="https://github.com/aryanjohnsharma?tab=repositories"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playSound('link')}
                        className="project-more-link"
                    >
                        Browse all on GitHub <PikaIcon icon={ExternalLinkSquareIcon} size={13} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </PageWrapper>
    );
};

export default Projects;
