import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { PikaIcon } from '@pikaicons/react';
import { SunIcon, MoonIcon } from '@pikaicons/core-free';
import BrandIcon from './BrandIcon';
import { useTheme } from '../context/ThemeContext';
import { EMAIL_ADDRESS } from '../utils/constants';
import { playSound } from '../utils/playPressSound';

const SKY_SCENES = [
    { id: 'morning', label: 'Morning', src: '/assets/footer/morning.jpg', isLight: true, alt: 'Golden sunrise breaking behind the hills and lake' },
    { id: 'afternoon', label: 'Afternoon', src: '/assets/footer/afternoon.jpg', isLight: true, alt: 'Bright sunlit afternoon clouds above the green hills' },
    { id: 'evening', label: 'Evening', src: '/assets/footer/evening.jpg', isLight: false, alt: 'Purple and orange evening twilight over the hills' },
    { id: 'night', label: 'Night', src: '/assets/footer/night.jpg', isLight: false, alt: 'Starry Milky Way night sky above the hill silhouette' },
];

const resolveAutoSky = (isDark, date = new Date()) => {
    const hour = date.getHours();
    if (!isDark) {
        if (hour >= 11 && hour < 17) return 'afternoon';
        return 'morning';
    }
    if ((hour >= 16 && hour < 21) || (hour >= 4 && hour < 7)) return 'evening';
    return 'night';
};

const navColumn = [
    { label: 'Home', to: '/' },
    { label: 'Projects', to: '/projects' },
    { label: 'Skills', to: '/skills' },
    { label: 'Setup', to: '/setup' },
    { label: 'Contact', to: '/contact' },
];

const shippedColumn = [
    { label: 'SRT Sidecar', href: 'https://srtsidecar.vercel.app' },
    { label: 'HushMux', href: 'https://hushmux.vercel.app' },
    { label: 'GitHub Repos', href: 'https://github.com/aryanjohnsharma?tab=repositories' },
];

const socialLinks = [
    { href: 'https://github.com/aryanjohnsharma', brandIcon: 'github', label: 'GitHub', external: true },
    { href: 'https://linkedin.com/in/aryanjohnsharma', brandIcon: 'linkedin', label: 'LinkedIn', external: true },
    { href: 'https://www.youtube.com/channel/UCeFsH_IUT8z6r3txk1JDwgA', brandIcon: 'youtube', label: 'YouTube', external: true },
    { href: 'https://x.com/aryanjohnsharma', brandIcon: 'x', label: 'X', external: true },
    {
        href: 'https://signal.me/#eu/DotlTZjESTGpeLRaWfriysKBF5ZbSsqkFXoMK26N9it0fnMk49tPTqsmO1BxXzhP',
        brandIcon: 'signal',
        label: 'Signal',
        external: true,
    },
    { href: `mailto:${EMAIL_ADDRESS}`, brandIcon: 'gmail', label: 'Email', external: false },
];

const techStack = [
    { name: 'React', brandIcon: 'react' },
    { name: 'Vite', brandIcon: 'vite' },
    { name: 'GitHub Pages', brandIcon: 'github' },
];

const Footer = ({ hideSocials = false }) => {
    const currentYear = new Date().getFullYear();
    const { isDark } = useTheme();
    const [now, setNow] = useState(() => new Date());
    const [manualSky, setManualSky] = useState(null);

    // Re-check local time every minute so the horizon transitions live across the day.
    useEffect(() => {
        const id = window.setInterval(() => setNow(new Date()), 60_000);
        return () => window.clearInterval(id);
    }, []);

    // When the user switches between light & dark mode, return to automatic theme-synced sky.
    useEffect(() => {
        setManualSky(null);
    }, [isDark]);

    const autoSky = useMemo(() => resolveAutoSky(isDark, now), [isDark, now]);
    const activeSky = manualSky || autoSky;
    const activeScene = SKY_SCENES.find((s) => s.id === activeSky) || SKY_SCENES[0];

    const formattedTime = useMemo(
        () =>
            now.toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
                hour12: false,
            }),
        [now]
    );

    const cycleSkyPreview = () => {
        playSound('soft');
        const idx = SKY_SCENES.findIndex((s) => s.id === activeSky);
        const nextScene = SKY_SCENES[(idx + 1) % SKY_SCENES.length];
        setManualSky(nextScene.id === autoSky ? null : nextScene.id);
    };

    return (
        <>
            <div className="page-container">
                <div className="pattern-separator" />
            </div>

            <footer className="footer-container">
                {/* Ponte-inspired structured bordered grid */}
                <div className="footer-shell">
                    <div className="footer-top-grid">
                        {/* Brand column */}
                        <div className="footer-cell footer-brand-cell">
                            <Link
                                to="/"
                                onClick={() => playSound('nav')}
                                className="footer-brand-link"
                                aria-label="Aryan Sharma — Home"
                            >
                                <img
                                    src="/assets/text logo.png"
                                    alt="Aryan Sharma"
                                    className="footer-brand-logo"
                                    draggable={false}
                                />
                                <span className="footer-brand-name">Aryan Sharma</span>
                            </Link>
                            <p className="footer-brand-tagline">
                                Developer · Video Editor · Growth Partner
                            </p>
                            <button
                                type="button"
                                onClick={cycleSkyPreview}
                                className="footer-sky-pill"
                                title="Click to preview Morning / Afternoon / Evening / Night skies"
                                aria-label={`Current footer sky: ${activeScene.label}. Click to preview the next time of day.`}
                            >
                                <PikaIcon
                                    icon={activeScene.isLight ? SunIcon : MoonIcon}
                                    size={12}
                                    color="var(--accent)"
                                    aria-hidden="true"
                                />
                                <span>
                                    {formattedTime} · {activeScene.label}
                                </span>
                            </button>
                        </div>

                        {/* Navigation column */}
                        <div className="footer-cell">
                            <h3 className="footer-col-heading">Navigate</h3>
                            <ul className="footer-link-list">
                                {navColumn.map((item) => (
                                    <li key={item.to}>
                                        <Link
                                            to={item.to}
                                            onClick={() => playSound('nav')}
                                            className="footer-text-link"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Shipped projects column */}
                        <div className="footer-cell">
                            <h3 className="footer-col-heading">Shipped</h3>
                            <ul className="footer-link-list">
                                {shippedColumn.map((item) => (
                                    <li key={item.href}>
                                        <a
                                            href={item.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={() => playSound('link')}
                                            className="footer-text-link"
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Connect column */}
                        <div className="footer-cell">
                            <h3 className="footer-col-heading">Connect</h3>
                            <ul className="footer-link-list">
                                {socialLinks.map((item) => (
                                    <li key={item.label}>
                                        <a
                                            href={item.href}
                                            target={item.external ? '_blank' : undefined}
                                            rel={item.external ? 'noopener noreferrer' : undefined}
                                            onClick={() => playSound('link')}
                                            className="footer-text-link"
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Slim meta bar (socials | built with | copyright) */}
                    <div className="footer-meta-bar">
                        <div className="footer-meta-socials">
                            {!hideSocials ? (
                                socialLinks.map((link) => (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        target={link.external ? '_blank' : undefined}
                                        rel={link.external ? 'noopener noreferrer' : undefined}
                                        onClick={() => playSound('link')}
                                        aria-label={link.label}
                                        title={link.label}
                                        className="footer-social-link"
                                    >
                                        <BrandIcon name={link.brandIcon} size={15} color="currentColor" />
                                    </a>
                                ))
                            ) : (
                                <span className="footer-meta-location">Dhanbad, Jharkhand · IN</span>
                            )}
                        </div>

                        <div className="footer-meta-tech">
                            {techStack.map((tech, idx) => (
                                <span key={tech.name} className="footer-tech-item">
                                    <BrandIcon name={tech.brandIcon} size={13} color="currentColor" />
                                    <span>{tech.name}</span>
                                    {idx < techStack.length - 1 && (
                                        <span className="footer-tech-dot" aria-hidden="true">·</span>
                                    )}
                                </span>
                            ))}
                        </div>

                        <p className="footer-copyright">
                            © {currentYear}{' '}
                            <a
                                href="https://github.com/aryanjohnsharma"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => playSound('link')}
                            >
                                Aryan Sharma
                            </a>
                        </p>
                    </div>
                </div>

                {/* Full-bleed time-of-day panoramic landscape with smooth cross-fade & gradual top blur */}
                <div
                    className="footer-panorama"
                    onContextMenu={(e) => e.preventDefault()}
                    onDragStart={(e) => e.preventDefault()}
                    aria-hidden="true"
                >
                    <div className="footer-panorama-images">
                        {SKY_SCENES.map((scene) => (
                            <img
                                key={scene.id}
                                src={scene.src}
                                alt=""
                                draggable={false}
                                decoding="async"
                                loading="eager"
                                className={`footer-panorama-img${activeSky === scene.id ? ' is-active' : ''}`}
                            />
                        ))}
                    </div>

                    {/* Progressive layered blur eroding the top edge seamlessly */}
                    <div className="footer-gradual-blur footer-blur-1" />
                    <div className="footer-gradual-blur footer-blur-2" />
                    <div className="footer-gradual-blur footer-blur-3" />

                    {/* Top color dissolve blending cleanly into --bg-base */}
                    <div className="footer-top-dissolve" />
                </div>
            </footer>
        </>
    );
};

export default Footer;
