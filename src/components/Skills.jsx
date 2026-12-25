import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PikaIcon } from '@pikaicons/react';
import { SparkleAi01Icon } from '@pikaicons/core-free';
import PageWrapper from './PageWrapper';
import BrandIcon from './BrandIcon';
import useIsMobile from '../hooks/useIsMobile';
import { playSound } from '../utils/playPressSound';

const skillsData = [
    { id: 'java', name: 'Java', category: 'Languages', href: 'https://www.java.com/', brandIcon: 'openjdk' },
    { id: 'js', name: 'JavaScript', category: 'Languages', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', brandIcon: 'javascript' },
    { id: 'ts', name: 'TypeScript', category: 'Languages', href: 'https://www.typescriptlang.org/', brandIcon: 'typescript' },
    { id: 'python', name: 'Python', category: 'Languages', href: 'https://www.python.org/', brandIcon: 'python' },
    { id: 'html', name: 'HTML5', category: 'Frontend', href: 'https://developer.mozilla.org/en-US/docs/Web/HTML', brandIcon: 'html5' },
    { id: 'css', name: 'CSS3', category: 'Frontend', href: 'https://developer.mozilla.org/en-US/docs/Web/CSS', brandIcon: 'css' },
    { id: 'bootstrap', name: 'Bootstrap', category: 'Frontend', href: 'https://getbootstrap.com/', brandIcon: 'bootstrap' },
    { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend', href: 'https://tailwindcss.com/', brandIcon: 'tailwindcss' },
    { id: 'react', name: 'React.js', category: 'Frontend', href: 'https://react.dev/', brandIcon: 'react' },
    { id: 'vite', name: 'Vite', category: 'Frontend', href: 'https://vite.dev/', brandIcon: 'vite' },
    { id: 'spring', name: 'Spring Boot', category: 'Backend', href: 'https://spring.io/projects/spring-boot', brandIcon: 'springboot' },
    { id: 'node', name: 'Node.js', category: 'Backend', href: 'https://nodejs.org/', brandIcon: 'nodedotjs' },
    { id: 'express', name: 'Express.js', category: 'Backend', href: 'https://expressjs.com/', brandIcon: 'express' },
    { id: 'mysql', name: 'MySQL', category: 'Databases', href: 'https://www.mysql.com/', brandIcon: 'mysql' },
    { id: 'mongo', name: 'MongoDB', category: 'Databases', href: 'https://www.mongodb.com/', brandIcon: 'mongodb' },
    { id: 'supabase', name: 'Supabase', category: 'Databases', href: 'https://supabase.com/', brandIcon: 'supabase' },
    { id: 'docker', name: 'Docker', category: 'Tools', href: 'https://www.docker.com/', brandIcon: 'docker' },
    { id: 'postman', name: 'Postman', category: 'Tools', href: 'https://www.postman.com/', brandIcon: 'postman' },
    { id: 'git', name: 'Git', category: 'Tools', href: 'https://git-scm.com/', brandIcon: 'git' },
    { id: 'github', name: 'GitHub', category: 'Tools', href: 'https://github.com/', brandIcon: 'github' },
    { id: 'figma', name: 'Figma', category: 'Tools', href: 'https://www.figma.com/', brandIcon: 'figma' },
    { id: 'photoshop', name: 'Photoshop', category: 'Creative', href: 'https://www.adobe.com/products/photoshop.html', brandIcon: 'adobephotoshop' },
    { id: 'premiere', name: 'Premiere Pro', category: 'Creative', href: 'https://www.adobe.com/products/premiere.html', brandIcon: 'adobepremierepro' },
    { id: 'davinci-resolve', name: 'DaVinci Resolve', category: 'Creative', href: 'https://www.blackmagicdesign.com/products/davinciresolve', brandIcon: 'davinciresolve' },
    { id: 'ffmpeg', name: 'FFmpeg', category: 'Creative', href: 'https://ffmpeg.org/', brandIcon: 'ffmpeg' },
    { id: 'handbrake', name: 'HandBrake', category: 'Creative', href: 'https://handbrake.fr/', brandIcon: 'handbrake' },
    { id: 'topaz-video-ai', name: 'Topaz Video AI', category: 'Creative', href: 'https://www.topazlabs.com/topaz-video-ai', icon: SparkleAi01Icon },
];

const categories = ['All', 'Languages', 'Frontend', 'Backend', 'Databases', 'Tools', 'Creative'];

const Skills = () => {
    const [activeFilter, setActiveFilter] = useState('All');
    const isMobile = useIsMobile();

    const filteredSkills = skillsData.filter((skill) =>
        activeFilter === 'All' ? true : skill.category === activeFilter
    );

    return (
        <PageWrapper>
            <div style={{ paddingTop: isMobile ? '78px' : '96px' }} />
            <div className="pattern-separator" />

            <div
                className="panel"
                style={{
                    padding: '2rem 1.5rem',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '1.25rem',
                    flexDirection: 'column',
                    width: '100%',
                    borderBottom: '1px solid var(--border-line)',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', width: '100%', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <h1
                        style={{
                            fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                            color: 'var(--text-primary)',
                            letterSpacing: '-0.03em',
                            fontWeight: 700,
                        }}
                    >
                        Skills.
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
                        {'//'} {filteredSkills.length} of {skillsData.length}
                    </span>
                </div>

                {/* Filter buttons */}
                <div
                    role="group"
                    aria-label="Filter skills by category"
                    style={{
                        display: 'flex',
                        gap: '0.45rem',
                        flexWrap: 'wrap',
                    }}
                >
                    {categories.map((cat) => {
                        const active = activeFilter === cat;
                        return (
                            <button
                                key={cat}
                                type="button"
                                aria-pressed={active}
                                onClick={() => {
                                    playSound('soft');
                                    setActiveFilter(cat);
                                }}
                                className={`filter-btn${active ? ' active' : ''}`}
                            >
                                {cat}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="panel" style={{ padding: 0, width: '100%' }}>
                <motion.div
                    layout
                    style={{
                        display: 'grid',
                        gridTemplateColumns: isMobile
                            ? 'repeat(2, 1fr)'
                            : 'repeat(auto-fill, minmax(200px, 1fr))',
                        gap: '1px',
                        width: '100%',
                        backgroundColor: 'var(--border-line)',
                    }}
                >
                    <AnimatePresence mode="popLayout">
                        {filteredSkills.map((skill) => (
                            <motion.a
                                layout
                                initial={{ opacity: 0, scale: 0.96 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.22 }}
                                key={skill.id}
                                href={skill.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => playSound('link')}
                                aria-label={`Open ${skill.name} website`}
                                className="skill-link"
                                style={{
                                    padding: isMobile ? '0.95rem 0.75rem' : '1.25rem 1.15rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'flex-start',
                                    gap: isMobile ? '0.6rem' : '0.8rem',
                                    minHeight: isMobile ? '78px' : '86px',
                                    textAlign: 'left',
                                    color: 'var(--text-body)',
                                    fontWeight: 500,
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: isMobile ? '0.82rem' : '0.92rem',
                                    cursor: 'pointer',
                                    backgroundColor: 'var(--bg-surface)',
                                    transition: 'background-color 0.2s ease, border-left-color 0.2s ease',
                                    borderLeft: '2px solid transparent',
                                    textDecoration: 'none',
                                }}
                            >
                                <span
                                    style={{
                                        width: isMobile ? '34px' : '38px',
                                        height: isMobile ? '34px' : '38px',
                                        flex: '0 0 auto',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        border: '1px solid var(--border-line)',
                                        backgroundColor: 'var(--bg-elevated)',
                                        color: 'var(--accent)',
                                    }}
                                >
                                    {skill.brandIcon ? (
                                        <BrandIcon
                                            name={skill.brandIcon}
                                            size={isMobile ? 18 : 20}
                                            color="var(--accent)"
                                        />
                                    ) : (
                                        <PikaIcon
                                            icon={skill.icon}
                                            size={isMobile ? 18 : 20}
                                            aria-hidden="true"
                                            className="skill-icon"
                                        />
                                    )}
                                </span>
                                <span
                                    style={{
                                        minWidth: 0,
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '0.25rem',
                                    }}
                                >
                                    <span
                                        style={{
                                            color: 'var(--text-primary)',
                                            lineHeight: 1.15,
                                            overflowWrap: 'anywhere',
                                        }}
                                    >
                                        {skill.name}
                                    </span>
                                    <span
                                        style={{
                                            color: 'var(--text-muted)',
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: isMobile ? '0.58rem' : '0.64rem',
                                            letterSpacing: '0.08em',
                                            lineHeight: 1,
                                            textTransform: 'uppercase',
                                        }}
                                    >
                                        {skill.category}
                                    </span>
                                </span>
                            </motion.a>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </PageWrapper>
    );
};

export default Skills;
