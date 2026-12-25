import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { MagicCard, GlobalSpotlight } from './MagicBento';
import BrandIcon from './BrandIcon';
import useIsMobile from '../hooks/useIsMobile';
import { useTheme } from '../context/ThemeContext';
import { playSound } from '../utils/playPressSound';

const SectionHeader = ({ title }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: '2rem' }}
        >
            <h2
                style={{
                    fontSize: 'clamp(1.5rem, 4vw, 2.25rem)',
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.03em',
                    display: 'inline-block',
                    position: 'relative',
                    isolation: 'isolate',
                    fontWeight: 700,
                }}
            >
                <span style={{ position: 'relative', zIndex: 1 }}>{title}</span>
                <span
                    aria-hidden="true"
                    style={{
                        position: 'absolute',
                        bottom: '6px',
                        left: '-6px',
                        right: '-6px',
                        height: '2px',
                        backgroundColor: 'var(--accent)',
                        opacity: 0.7,
                        zIndex: 0,
                    }}
                />
            </h2>
        </motion.div>
    );
};

const AboutCard = ({
    children,
    delay,
    colSpan,
    accent,
    interactive = true,
    className = '',
    style: extraStyle = {},
}) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-40px' });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.5, delay }}
            style={{
                gridColumn: colSpan,
                height: '100%',
            }}
        >
            <MagicCard
                className={`glass-panel about-magic-card ${className}`.trim()}
                style={{
                    padding: 'clamp(1.5rem, 4vw, 2.5rem)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: '1rem',
                    height: '100%',
                    borderTop: accent ? '2px solid var(--accent)' : '1px solid var(--border-line)',
                    ...extraStyle,
                }}
                enableStars={Boolean(accent) && interactive}
                enableTilt={interactive}
                enableMagnetism={interactive}
                clickEffect={interactive}
                glowColor="255, 106, 0"
            >
                {children}
            </MagicCard>
        </motion.div>
    );
};

const About = () => {
    const isMobile = useIsMobile();
    const { isDark } = useTheme();
    const gridRef = useRef(null);

    return (
        <div
            id="about"
            style={{
                padding: '2rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
            }}
        >
            <SectionHeader title="About." />

            <GlobalSpotlight gridRef={gridRef} glowColor="255, 106, 0" />

            <div
                ref={gridRef}
                className="bento-section"
                style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))',
                    gridAutoRows: 'auto',
                    gap: '1rem',
                    width: '100%',
                    marginTop: '0.5rem',
                }}
            >
                {/* Main Narrative — synced with GitHub profile README */}
                <AboutCard delay={0.05} colSpan={isMobile ? 'auto' : '1 / -1'} accent className="shimmer-effect">
                    <div
                        style={{
                            fontSize: 'clamp(1.05rem, 2.3vw, 1.55rem)',
                            lineHeight: 1.6,
                            color: 'var(--text-body)',
                        }}
                    >
                        <p style={{ marginBottom: '1.1rem' }}>
                            I&apos;m <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Aryan Sharma</strong> — a B.Tech fresher passionate about shipping things that help people.
                        </p>
                        <p style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.08rem)', lineHeight: 1.7 }}>
                            I build local-first web apps and full-stack products across React, TypeScript, Java/Spring Boot, and Node/MERN — and also work as a growth partner and video editor for clients worldwide.
                        </p>
                        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginTop: '1.25rem' }}>
                            <a
                                href="https://www.fiverr.com/s/61z5wwX"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => playSound('link')}
                                className="about-badge"
                            >
                                <BrandIcon name="fiverr" size={14} color="var(--accent)" />
                                Fiverr Level 2 · 5★ Rated
                            </a>
                            <span className="about-badge">
                                Dhanbad, Jharkhand, IN
                            </span>
                        </div>
                    </div>
                </AboutCard>

                {/* Location Card — static frame so iframe never steals tilt/magnetism */}
                <AboutCard
                    delay={0.12}
                    interactive={false}
                    style={{ padding: 0, overflow: 'hidden', minHeight: '220px' }}
                >
                    <div
                        style={{
                            position: 'relative',
                            width: '100%',
                            height: '100%',
                            minHeight: '220px',
                            overflow: 'hidden',
                            borderRadius: 0,
                            background: 'var(--bg-elevated)',
                        }}
                    >
                        <iframe
                            src="https://maps.google.com/maps?q=Dhanbad,Jharkhand,India&t=m&z=10&ie=UTF8&iwloc=B&output=embed"
                            style={{
                                position: 'absolute',
                                inset: 0,
                                width: '100%',
                                height: '100%',
                                border: 0,
                                filter: isDark
                                    ? 'invert(0.9) hue-rotate(180deg) brightness(0.86) contrast(0.9)'
                                    : 'none',
                                transition: 'filter 0.35s ease',
                            }}
                            title="Map of Dhanbad, Jharkhand, India"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                        <div className="map-caption-bar">Dhanbad, Jharkhand · IN</div>
                    </div>
                </AboutCard>

                {/* Current Focus Card */}
                <AboutCard delay={0.18}>
                    <h3
                        style={{
                            fontSize: '0.78rem',
                            color: 'var(--text-muted)',
                            marginBottom: '0.6rem',
                            fontFamily: 'var(--font-mono)',
                            textTransform: 'uppercase',
                            letterSpacing: '2px',
                        }}
                    >
                        {'//'} Current Focus
                    </h3>
                    <ul
                        style={{
                            listStyle: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.7rem',
                            color: 'var(--text-body)',
                            fontSize: '0.95rem',
                        }}
                    >
                        <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--accent)', flexShrink: 0 }} />
                            Local-first AI &amp; creator tools
                        </li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--accent)', flexShrink: 0 }} />
                            Full-stack web apps &amp; AI agents
                        </li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--accent)', flexShrink: 0 }} />
                            Client video editing &amp; growth systems
                        </li>
                    </ul>
                </AboutCard>
            </div>
        </div>
    );
};

export default About;
