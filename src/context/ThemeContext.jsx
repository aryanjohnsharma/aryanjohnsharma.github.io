import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';

const ThemeContext = createContext({
    theme: 'dark',
    isDark: true,
    setTheme: () => {},
    toggleTheme: () => {},
});

const getInitialTheme = () => {
    if (typeof document !== 'undefined') {
        const attr = document.documentElement.getAttribute('data-theme');
        if (attr === 'light' || attr === 'dark') return attr;
    }
    try {
        const saved = localStorage.getItem('theme');
        if (saved === 'light' || saved === 'dark') return saved;
    } catch {
        // Ignore storage errors
    }
    if (typeof window !== 'undefined' && window.matchMedia) {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'dark';
};

export const ThemeProvider = ({ children }) => {
    const [theme, setThemeState] = useState(getInitialTheme);

    const applyDomTheme = useCallback((nextTheme) => {
        document.documentElement.setAttribute('data-theme', nextTheme);
        try {
            localStorage.setItem('theme', nextTheme);
        } catch {
            // Ignore storage errors
        }
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) {
            meta.setAttribute('content', nextTheme === 'light' ? '#f5f5f0' : '#000000');
        }
    }, []);

    useEffect(() => {
        applyDomTheme(theme);
    }, [theme, applyDomTheme]);

    const setTheme = useCallback((nextTheme) => {
        setThemeState(nextTheme === 'light' ? 'light' : 'dark');
    }, []);

    const toggleTheme = useCallback((options = {}) => {
        const nextTheme = theme === 'dark' ? 'light' : 'dark';
        const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        const canTransition = options.animate !== false && document.startViewTransition && !prefersReducedMotion;

        if (canTransition) {
            try {
                const transition = document.startViewTransition(() => {
                    applyDomTheme(nextTheme);
                    setThemeState(nextTheme);
                });

                transition.ready
                    .then(() => {
                        document.documentElement.animate(
                            { clipPath: ['inset(0 0 100% 0)', 'inset(0)'] },
                            {
                                duration: 550,
                                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                                pseudoElement: '::view-transition-new(root)',
                            }
                        );
                    })
                    .catch(() => {
                        // Ignore aborted view transitions (e.g. rapid double click)
                    });
                return;
            } catch {
                // Fall back to instant swap
            }
        }

        applyDomTheme(nextTheme);
        setThemeState(nextTheme);
    }, [theme, applyDomTheme]);

    const value = useMemo(
        () => ({ theme, isDark: theme === 'dark', setTheme, toggleTheme }),
        [theme, setTheme, toggleTheme]
    );

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext);
