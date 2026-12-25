import { lazy, Suspense, useEffect, useMemo } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Hero';
import SpotifyWidget from './components/SpotifyWidget';
import CalWidget from './components/CalWidget';
import GradientASCII from './components/GradientASCII';
import ScrollToTop from './components/ScrollToTop';
import EmailCopyToast from './components/EmailCopyToast';
import { useTheme } from './context/ThemeContext';

const loadProjects = () => import('./components/Projects');
const loadSkills = () => import('./components/Skills');
const loadSetup = () => import('./components/Setup');
const loadContact = () => import('./components/Contact');

const Projects = lazy(loadProjects);
const Skills = lazy(loadSkills);
const Setup = lazy(loadSetup);
const Contact = lazy(loadContact);
const NotFound = lazy(() => import('./components/NotFound'));

const DARK_COLORS = ['#1d0b02', '#451a03', '#a44408', '#e9853c'];
const LIGHT_COLORS = ['#fff5d3', '#ffdfbc', '#ffa37e', '#ff822d'];

const RouteFallback = () => (
    <div
        className="page-container"
        style={{
            minHeight: '55vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
        }}
    >
        Loading...
    </div>
);

function App() {
    const location = useLocation();
    const { isDark } = useTheme();
    const asciiColors = useMemo(() => (isDark ? DARK_COLORS : LIGHT_COLORS), [isDark]);
    const asciiDpr = useMemo(
        () => (typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 1.5) : 1),
        []
    );

    // Preload lazy route chunks in the background so tab switching is instant with no Suspense stall.
    useEffect(() => {
        const timer = window.setTimeout(() => {
            loadProjects();
            loadSkills();
            loadSetup();
            loadContact();
        }, 400);
        return () => window.clearTimeout(timer);
    }, []);

    return (
        <MotionConfig reducedMotion="user">
            <div className="app-container">
                <a href="#main-content" className="skip-link">
                    Skip to content
                </a>

                <div
                    className="site-background"
                    aria-hidden="true"
                    style={{ opacity: isDark ? 0.46 : 0.52 }}
                >
                    <GradientASCII
                        colors={asciiColors}
                        shape="horizon"
                        characters=" =+xX0S8#@"
                        cellSize={24}
                        density={0.52}
                        glyphOpacity={0.3}
                        gradientOpacity={0.68}
                        glow={0.18}
                        flicker={0.08}
                        softness={0.83}
                        flow={0.35}
                        speed={0.45}
                        mouseInteraction={false}
                        clickEffect="none"
                        scrambleRadius={0.12}
                        fontFamily="'JetBrains Mono', ui-monospace, monospace"
                        lightMode={!isDark}
                        dpr={asciiDpr}
                    />
                </div>

                <ScrollToTop />
                <Navbar />

                <main id="main-content" tabIndex={-1}>
                    <Suspense fallback={<RouteFallback />}>
                        <Routes location={location} key={location.pathname}>
                            <Route path="/" element={<Home />} />
                            <Route path="/projects" element={<Projects />} />
                            <Route path="/skills" element={<Skills />} />
                            <Route path="/setup" element={<Setup />} />
                            <Route path="/contact" element={<Contact />} />
                            <Route path="*" element={<NotFound />} />
                        </Routes>
                    </Suspense>
                </main>

                <Footer hideSocials={location.pathname === '/contact'} />
                <SpotifyWidget />
                <CalWidget />
                <EmailCopyToast />
            </div>
        </MotionConfig>
    );
}

export default App;
