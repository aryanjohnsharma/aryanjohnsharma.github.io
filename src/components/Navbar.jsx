import { useState, useEffect, useRef, useCallback } from 'react';
import { NavLink } from 'react-router-dom';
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
import { playSound } from '../utils/playPressSound';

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
            const minWidth = 700;
            const maxWidth = Math.min(768, window.innerWidth - 48);
            nav.style.width = `${maxWidth - (maxWidth - minWidth) * easeProgress}px`;
        } else {
            setIsScrolling(false);
            nav.style.width = `${Math.min(768, window.innerWidth - 48)}px`;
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
                    className={`main-nav${isScrolling ? ' scrolling' : ''}`}
                >
                    <div className="nav-inner">
                        {!isMobile && (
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
                        )}
                        <ul className="nav-list">
                            {navItems.map((item) => (
                                <li key={item.path} className="nav-item">
                                    <NavLink
                                        to={item.path}
                                        end={item.path === '/'}
                                        onClick={() => playSound('nav')}
                                        className={({ isActive }) =>
                                            `nav-link${isActive ? ' active' : ''}`
                                        }
                                    >
                                        <span className="nav-indicator" aria-hidden="true" />
                                        <span className="nav-icon" aria-hidden="true">
                                            <PikaIcon icon={item.icon} size={20} />
                                        </span>
                                        <span
                                            className={`nav-label${item.path === '/contact' && !isMobile ? ' nav-label-contact' : ''}`}
                                        >
                                            {item.path === '/contact' && !isMobile ? (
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
                            {!isMobile && (
                                <li className="nav-item nav-theme-toggle">
                                    <ThemeToggle size={32} />
                                </li>
                            )}
                        </ul>
                    </div>
                </nav>
            </div>
        </>
    );
};

export default Navbar;
