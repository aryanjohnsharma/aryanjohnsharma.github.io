import { motion, AnimatePresence } from 'framer-motion';
import { PikaIcon } from '@pikaicons/react';
import { MoonIcon, SunIcon } from '@pikaicons/core-free';
import { useTheme } from '../context/ThemeContext';
import { playSound } from '../utils/playPressSound';

const ThemeToggle = ({ size = 34 }) => {
    const { isDark, toggleTheme } = useTheme();

    const handleClick = () => {
        playSound('toggle');
        toggleTheme();
    };

    return (
        <button
            type="button"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={handleClick}
            className="theme-toggle-btn"
            style={{
                width: size,
                height: size,
                background: isDark ? '#000000' : '#ffffff',
                boxShadow: isDark
                    ? '0 0 0 1.5px rgba(255,255,255,0.16)'
                    : '0 0 0 1.5px rgba(0,0,0,0.12)',
            }}
        >
            <AnimatePresence mode="wait">
                {isDark ? (
                    <motion.span
                        key="moon"
                        initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                        animate={{ rotate: 0, opacity: 1, scale: 1 }}
                        exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        style={{ display: 'flex', color: '#ffffff' }}
                    >
                        <PikaIcon icon={MoonIcon} size={size * 0.55} aria-hidden="true" />
                    </motion.span>
                ) : (
                    <motion.span
                        key="sun"
                        initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                        animate={{ rotate: 0, opacity: 1, scale: 1 }}
                        exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        style={{ display: 'flex', color: '#000000' }}
                    >
                        <PikaIcon icon={SunIcon} size={size * 0.55} aria-hidden="true" />
                    </motion.span>
                )}
            </AnimatePresence>
        </button>
    );
};

export default ThemeToggle;
