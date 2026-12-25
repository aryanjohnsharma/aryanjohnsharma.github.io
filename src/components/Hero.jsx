import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PikaIcon } from '@pikaicons/react';
import { CalendarIcon, CopyIcon, CheckTickCircleIcon, LayerThreeIcon } from '@pikaicons/core-free';
import PageWrapper from './PageWrapper';
import ShinyText from './ShinyText/ShinyText';
import About from './About';
import BrandIcon from './BrandIcon';
import useIsMobile from '../hooks/useIsMobile';
import { useTheme } from '../context/ThemeContext';
import { EMAIL_ADDRESS, CAL_LINK, CAL_NAMESPACE, CAL_CONFIG, SOCIAL_LINKS, copyTextToClipboard } from '../utils/constants';
import { playSound } from '../utils/playPressSound';

const MagneticControl = ({ children, href, to, primary, tertiary, onClick, className = '', ariaLabel, title, calProps }) => {
    const ref = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const isMobile = useIsMobile();

    const handleMouse = (e) => {
        if (isMobile || !ref.current) return;
        const { clientX, clientY } = e;
        const { height, width, left, top } = ref.current.getBoundingClientRect();
        setPosition({
            x: (clientX - (left + width / 2)) * 0.16,
            y: (clientY - (top + height / 2)) * 0.16,
        });
    };

    const reset = () => setPosition({ x: 0, y: 0 });

    const variantClass = primary ? 'btn-primary' : tertiary ? 'btn-tertiary' : 'btn-secondary';

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
            animate={{ x: position.x, y: position.y }}
            transition={{ type: 'spring', stiffness: 180, damping: 18, mass: 0.1 }}
            style={{ display: 'inline-block' }}
        >
            {to ? (
                <Link
                    to={to}
                    className={`${variantClass} ${className}`.trim()}
                    onClick={onClick}
                    aria-label={ariaLabel}
                    title={title}
                >
                    {children}
                </Link>
            ) : href ? (
                <a
                    href={href}
                    className={`${variantClass} ${className}`.trim()}
                    onClick={onClick}
                    aria-label={ariaLabel}
                    title={title}
                >
                    {children}
                </a>
            ) : (
                <button
                    type="button"
                    className={`${variantClass} ${className}`.trim()}
                    onClick={onClick}
                    aria-label={ariaLabel}
                    title={title}
                    {...calProps}
                >
                    {children}
                </button>
            )}
        </motion.div>
    );
};

const Hero = () => {
    const isMobile = useIsMobile();
    const { isDark } = useTheme();
    const [isHovered, setIsHovered] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        const ok = await copyTextToClipboard(EMAIL_ADDRESS);
        if (!ok) return;
        playSound('copy');
        setCopied(true);
        window.dispatchEvent(new CustomEvent('portfolio:email-copied'));
        window.setTimeout(() => setCopied(false), 2000);
    };

    return (
        <PageWrapper>
            <div
                className="panel"
                style={{
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    width: '100%',
                    marginTop: isMobile ? '78px' : '100px',
                }}
            >
                {/* Profile Header Block */}
                <div
                    style={{
                        display: 'flex',
                        flexDirection: isMobile ? 'column' : 'row',
                        width: '100%',
                        borderTop: '1px solid var(--border-line)',
                    }}
                >
                    {/* Avatar Container */}
                    <div
                        style={{
                            padding: '1.5rem',
                            borderRight: isMobile ? 'none' : '1px solid var(--border-line)',
                            borderBottom: isMobile ? '1px solid var(--border-line)' : 'none',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                        }}
                    >
                        <div
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}
                            onContextMenu={(e) => e.preventDefault()}
                            onDragStart={(e) => e.preventDefault()}
                            style={{
                                width: isMobile ? '110px' : '150px',
                                height: isMobile ? '110px' : '150px',
                                border: '1px solid var(--border-line)',
                                backgroundColor: 'var(--bg-base)',
                                padding: '4px',
                                position: 'relative',
                                zIndex: 10,
                                userSelect: 'none',
                                WebkitUserSelect: 'none',
                                WebkitTouchCallout: 'none',
                            }}
                        >
                            <picture style={{ display: 'block', width: '100%', height: '100%' }}>
                                <source srcSet="/assets/pfp_new.webp" type="image/webp" />
                                <img
                                    src="/assets/pfp_new.jpeg"
                                    alt="Aryan Sharma"
                                    width={150}
                                    height={150}
                                    loading="eager"
                                    decoding="async"
                                    draggable={false}
                                    onContextMenu={(e) => e.preventDefault()}
                                    onDragStart={(e) => e.preventDefault()}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        display: 'block',
                                        pointerEvents: 'none',
                                        userSelect: 'none',
                                        WebkitUserDrag: 'none',
                                        WebkitTouchCallout: 'none',
                                        filter: isHovered
                                            ? 'grayscale(0%) contrast(1)'
                                            : isDark
                                                ? 'grayscale(80%) contrast(1.2)'
                                                : 'grayscale(20%)',
                                        transition: 'filter 0.3s ease',
                                    }}
                                />
                            </picture>
                        </div>
                    </div>

                    {/* Content Container */}
                    <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
                        <div
                            style={{
                                padding: '1rem 1.5rem',
                                borderBottom: '1px solid var(--border-line)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                flexWrap: 'wrap',
                                gap: '0.5rem',
                            }}
                        >
                            <motion.h1
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                style={{
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: 'clamp(2rem, 5vw, 3rem)',
                                    lineHeight: 1.1,
                                    letterSpacing: '-0.04em',
                                    color: 'var(--text-primary)',
                                    fontWeight: 700,
                                }}
                            >
                                <ShinyText
                                    text="Aryan Sharma"
                                    speed={3}
                                    color={isDark ? '#ffffff' : '#111111'}
                                    shineColor="#FF6A00"
                                    spread={120}
                                />
                            </motion.h1>
                            <span className="status-pill">
                                Open for hire
                            </span>
                        </div>

                        <div
                            style={{
                                padding: '0.8rem 1.5rem',
                                borderBottom: '1px solid var(--border-line)',
                                fontFamily: 'var(--font-mono)',
                                color: 'var(--text-body)',
                                display: 'flex',
                                alignItems: 'center',
                                flexWrap: 'wrap',
                                fontSize: isMobile ? '0.78rem' : '0.88rem',
                                gap: '0.45rem',
                            }}
                        >
                            <span>Developer</span>
                            <span style={{ color: 'var(--accent)' }}>{'//'}</span>
                            <span>Growth Partner</span>
                        </div>

                        <div
                            style={{
                                padding: '1.2rem 1.5rem',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '0.85rem',
                            }}
                        >
                            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
                                <MagneticControl
                                    primary
                                    onClick={() => playSound('open')}
                                    ariaLabel="Book a discovery call"
                                    title="Book a discovery call"
                                    calProps={{
                                        'data-cal-namespace': CAL_NAMESPACE,
                                        'data-cal-link': CAL_LINK,
                                        'data-cal-config': CAL_CONFIG,
                                    }}
                                >
                                    <PikaIcon icon={CalendarIcon} size={14} aria-hidden="true" />
                                    Book a Call
                                </MagneticControl>

                                <MagneticControl
                                    onClick={handleCopyEmail}
                                    ariaLabel={`Copy email address ${EMAIL_ADDRESS}`}
                                    title="Shortcut: press E"
                                >
                                    <PikaIcon icon={copied ? CheckTickCircleIcon : CopyIcon} size={14} aria-hidden="true" />
                                    {copied ? 'Copied!' : 'Copy Email'}
                                </MagneticControl>

                                <MagneticControl
                                    tertiary
                                    to="/projects"
                                    onClick={() => playSound('nav')}
                                    ariaLabel="See shipped apps"
                                >
                                    <PikaIcon icon={LayerThreeIcon} size={14} aria-hidden="true" />
                                    <span>Shipped Apps</span>
                                    <span className="btn-tertiary-arrow" aria-hidden="true">→</span>
                                </MagneticControl>
                            </div>

                            <blockquote className="email-kbd-quote">
                                {isMobile ? (
                                    <>
                                        Tap copy for <code>{EMAIL_ADDRESS}</code>
                                    </>
                                ) : (
                                    <>
                                        Press <kbd>E</kbd> to copy <code>{EMAIL_ADDRESS}</code>
                                    </>
                                )}
                            </blockquote>
                        </div>
                    </div>
                </div>

                {/* Social Bar */}
                <div
                    style={{
                        padding: '1rem 1.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: isMobile ? 'center' : 'flex-start',
                        flexWrap: 'wrap',
                        gap: '1.1rem',
                        borderBottom: '1px solid var(--border-line)',
                    }}
                >
                    {SOCIAL_LINKS.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            target={link.external ? '_blank' : undefined}
                            rel={link.external ? 'noopener noreferrer' : undefined}
                            onClick={() => playSound('link')}
                            aria-label={link.label}
                            title={link.label}
                            className="hero-social-link"
                        >
                            <BrandIcon name={link.brandIcon} size={19} color="currentColor" />
                        </a>
                    ))}
                </div>
            </div>

            <div className="panel" style={{ paddingBottom: '2rem' }}>
                <About />
            </div>
        </PageWrapper>
    );
};

export default Hero;
