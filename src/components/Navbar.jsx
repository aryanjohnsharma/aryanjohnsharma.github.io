import { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { PikaIcon } from '@pikaicons/react';
import {
    HomeIcon,
    LayerThreeIcon,
    CodeIcon,
    Settings01Icon,
    SendPlaneHorizontalIcon,
} from '@pikaicons/core-free';
import ThemeToggle from './ThemeToggle';
import useIsMobile from '../hooks/useIsMobile';
import { useTheme } from '../context/ThemeContext';
import { playSound } from '../utils/playPressSound';

// Lazy-load the GlassSurface WebGL engine so the initial JS chunk stays lean.
const LazyGlassBar = lazy(async () => {
    const mod = await import('./GlassSurface/GlassSurface');
    return {
        default: ({ children, isMobile, isDark, activeIndex, onSelectIndex, isScrolling }) => {
            const GlassSurface = mod.default;
            const GlassLens = mod.GlassLens;

            if (isMobile) {
                return (
                    <GlassSurface
                        width="100%"
                        height={66}
                        borderRadius={33}
                        tint={isDark ? '#0e0b09' : '#ffeddf'}
                        tintOpacity={isDark ? 0.48 : 0.1}
                        frost={isDark ? 7 : 3}
                        refraction={1}
                        depth={21}
                        zoom={1.05}
                        dispersion={0}
                        shine={1}
                        lightAngle={0}
                        shadow={0.55}
                        saturation={1.05}
                        brightness={isDark ? 0.86 : 1}
                        elasticity={1}
                        followPointer={false}
                        adaptive={false}
                        className="mobile-glass-surface"
                    >
                        {children}
                        {activeIndex >= 0 && (
                            <GlassLens
                                control="tabs"
                                value={activeIndex}
                                onChange={onSelectIndex}
                                tint={isDark ? 'rgba(255, 106, 0, 0.24)' : 'rgba(255, 106, 0, 0.16)'}
                            />
                        )}
                    </GlassSurface>
                );
            }

            // Desktop: outer GlassSurface capsule fades in ONLY while scrolling,
            // while the inner bare GlassSurface powers the bouncy GlassLens on route switches.
            return (
                <div className={`desktop-nav-stage${isScrolling ? ' is-scrolling' : ''}`}>
                    <div className="desktop-glass-bg" aria-hidden="true">
                        <GlassSurface
                            width="100%"
                            height={68}
                            borderRadius={34}
                            tint="auto"
                            tintOpacity={isDark ? 0.56 : 0.52}
                            frost={12}
                            refraction={1}
                            depth={20}
                            zoom={1}
                            dispersion={0}
                            shine={1}
                            lightAngle={0}
                            shadow={0.5}
                            saturation={1}
                            brightness={1}
                            elasticity={1}
                            followPointer={false}
                            interactive={false}
                            adaptive={false}
                            className="desktop-glass-surface"
                        />
                    </div>
                    <div className="desktop-nav-fg">
                        {children({ GlassSurface, GlassLens })}
                    </div>
                </div>
            );
        },
    };
});

const navItems = [
    { label: 'Home', path: '/', icon: HomeIcon },
    { label: 'Projects', path: '/projects', icon: LayerThreeIcon },
    { label: 'Skills', path: '/skills', icon: CodeIcon },
    { label: 'Setup', path: '/setup', icon: Settings01Icon },
    { label: 'Contact', path: '/contact', icon: SendPlaneHorizontalIcon },
];

const Navbar = () => {
    const navRef = useRef(null);
    const rafId = useRef(null);
    const [isScrolling, setIsScrolling] = useState(false);
    const isMobile = useIsMobile();
    const { isDark } = useTheme();
    const { pathname } = useLocation();
    const navigate = useNavigate();

    const cleanPath = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
    const pathnameRef = useRef(cleanPath);
    pathnameRef.current = cleanPath;

    const activeIndex = navItems.findIndex((item) => item.path === cleanPath);

    const handleSelectIndex = useCallback(
        (index) => {
            const target = navItems[index];
            if (!target || target.path === pathnameRef.current) return;
            pathnameRef.current = target.path;
            playSound('nav');
            navigate(target.path);
        },
        [navigate]
    );

    const handleNavClick = useCallback((path) => {
        if (path === pathnameRef.current) return;
        pathnameRef.current = path;
        playSound('nav');
    }, []);

    const MAX_SCROLL = 1000;

    const updateNav = useCallback(() => {
        const nav = navRef.current;
        if (!nav) return;

        if (window.innerWidth <= 768) {
            nav.style.width = '';
            setIsScrolling(window.scrollY > 0);
            rafId.current = null;
            return;
        }

        if (window.scrollY > 0) {
            setIsScrolling(true);
            const scrollProgress = Math.min(window.scrollY / MAX_SCROLL, 1);
            const easeProgress = 1 - Math.pow(1 - scrollProgress, 4);
            const maxWidth = Math.min(900, window.innerWidth - 48);
            const minWidth = Math.min(828, maxWidth);
            nav.style.width = `${maxWidth - (maxWidth - minWidth) * easeProgress}px`;
        } else {
            setIsScrolling(false);
            nav.style.width = `${Math.min(900, window.innerWidth - 48)}px`;
        }

        rafId.current = null;
    }, []);

    useEffect(() => {
        updateNav();

        const handleScroll = () => {
            if (!rafId.current) {
                rafId.current = requestAnimationFrame(updateNav);
            }
        };

        const handleResize = () => updateNav();

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleResize, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
            if (rafId.current) cancelAnimationFrame(rafId.current);
        };
    }, [updateNav]);

    const mobileNavList = (
        <ul className="nav-list">
            {navItems.map((item) => (
                <li key={item.path} className="nav-item">
                    <NavLink
                        to={item.path}
                        end={item.path === '/'}
                        onClick={() => handleNavClick(item.path)}
                        className={({ isActive }) =>
                            `nav-link${isActive ? ' active' : ''}`
                        }
                    >
                        <span className="nav-icon" aria-hidden="true">
                            <PikaIcon icon={item.icon} size={20} />
                        </span>
                        <span className="nav-label">{item.label}</span>
                    </NavLink>
                </li>
            ))}
        </ul>
    );

    const desktopLinksList = (
        <ul className="nav-list desktop-nav-list">
            {navItems.map((item) => (
                <li key={item.path} className="nav-item">
                    <NavLink
                        to={item.path}
                        end={item.path === '/'}
                        onClick={() => handleNavClick(item.path)}
                        className={({ isActive }) =>
                            `nav-link desktop-nav-link${isActive ? ' active' : ''}`
                        }
                    >
                        <span
                            className={`nav-label${item.path === '/contact' ? ' nav-label-contact' : ''}`}
                        >
                            {item.path === '/contact' ? (
                                <>
                                    <span className="nav-label-default">Contact</span>
                                    <span className="nav-label-hover" aria-hidden="true">Hire Me!</span>
                                </>
                            ) : (
                                item.label
                            )}
                        </span>
                    </NavLink>
                </li>
            ))}
        </ul>
    );

    const renderDesktopInner = (GlassSurface, GlassLens) => (
        <div className="nav-inner desktop-glass-inner">
            <NavLink
                to="/"
                className="nav-logo"
                aria-label="Aryan Sharma — Home"
                onClick={() => playSound('nav')}
            >
                <img
                    src="/assets/text logo.png"
                    alt="Aryan Sharma"
                    className="nav-logo-img"
                />
            </NavLink>

            {GlassSurface && GlassLens ? (
                <GlassSurface
                    bare
                    width="auto"
                    height={40}
                    borderRadius={20}
                    interactive={false}
                    adaptive={false}
                    className="desktop-lens-track"
                >
                    {desktopLinksList}
                    {activeIndex >= 0 && (
                        <GlassLens
                            control="tabs"
                            value={activeIndex}
                            onChange={handleSelectIndex}
                            tint={isDark ? 'rgba(255, 106, 0, 0.22)' : 'rgba(255, 106, 0, 0.16)'}
                        />
                    )}
                </GlassSurface>
            ) : (
                desktopLinksList
            )}

            <div className="nav-theme-toggle">
                <ThemeToggle size={32} />
            </div>
        </div>
    );

    const mobileInner = (
        <div className="mobile-glass-inner">
            {mobileNavList}
        </div>
    );

    const mobileFallbackBar = (
        <div className="mobile-glass-fallback">
            {mobileNavList}
        </div>
    );

    const desktopFallbackBar = (
        <div className={`desktop-nav-stage${isScrolling ? ' is-scrolling' : ''}`}>
            <div className="desktop-nav-fg">
                {renderDesktopInner(null, null)}
            </div>
        </div>
    );

    return (
        <>
            {/* Mobile: subtle top scrim so scrolled text stays cleanly separated from floating pills */}
            {isMobile && <div className="mobile-top-scrim" aria-hidden="true" />}

            {/* Mobile: logo balanced opposite the theme toggle */}
            {isMobile && (
                <NavLink
                    to="/"
                    className="mobile-nav-logo"
                    aria-label="Home"
                    onClick={() => playSound('nav')}
                >
                    <img
                        src="/assets/text logo.png"
                        alt="Aryan Sharma"
                        className="mobile-nav-logo-img"
                    />
                </NavLink>
            )}

            {/* Mobile: floating theme toggle in top-right */}
            {isMobile && (
                <div className="mobile-theme-toggle">
                    <ThemeToggle size={30} />
                </div>
            )}

            <div className="nav-wrapper">
                <nav
                    ref={navRef}
                    id="main-nav"
                    aria-label="Primary navigation"
                    className={`main-nav${isScrolling ? ' scrolling' : ''}${isMobile ? ' main-nav-glass' : ''}`}
                >
                    <Suspense fallback={isMobile ? mobileFallbackBar : desktopFallbackBar}>
                        <LazyGlassBar
                            isMobile={isMobile}
                            isDark={isDark}
                            activeIndex={activeIndex}
                            onSelectIndex={handleSelectIndex}
                            isScrolling={isScrolling}
                        >
                            {isMobile
                                ? mobileInner
                                : ({ GlassSurface, GlassLens }) => renderDesktopInner(GlassSurface, GlassLens)}
                        </LazyGlassBar>
                    </Suspense>
                </nav>
            </div>
        </>
    );
};

export default Navbar;
