import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PikaIcon } from '@pikaicons/react';
import { HomeIcon, LayerThreeIcon } from '@pikaicons/core-free';
import PageWrapper from './PageWrapper';
import useIsMobile from '../hooks/useIsMobile';
import { playSound } from '../utils/playPressSound';

const NotFound = () => {
    const isMobile = useIsMobile();

    return (
        <PageWrapper>
            <div style={{ paddingTop: isMobile ? '78px' : '96px' }} />
            <div className="pattern-separator" />
            <div
                className="panel"
                style={{
                    padding: isMobile ? '3.5rem 1.5rem' : '5rem 2.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '1.25rem',
                    borderBottom: '1px solid var(--border-line)',
                }}
            >
                <span
                    style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        color: 'var(--accent)',
                    }}
                >
                    {'//'} Error 404
                </span>

                <motion.h1
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    style={{
                        fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
                        lineHeight: 1,
                        letterSpacing: '-0.05em',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                    }}
                >
                    Lost in the void.
                </motion.h1>

                <p
                    style={{
                        maxWidth: '34rem',
                        fontFamily: 'var(--font-mono)',
                        fontSize: isMobile ? '0.85rem' : '0.95rem',
                        lineHeight: 1.7,
                        color: 'var(--text-body)',
                    }}
                >
                    This route doesn&apos;t exist — or it shipped somewhere else. Head back home or check out what I&apos;ve built.
                </p>

                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                    <Link
                        to="/"
                        className="btn-primary"
                        onClick={() => playSound('nav')}
                    >
                        <PikaIcon icon={HomeIcon} size={14} aria-hidden="true" />
                        Back Home
                    </Link>
                    <Link
                        to="/projects"
                        className="btn-secondary"
                        onClick={() => playSound('nav')}
                    >
                        <PikaIcon icon={LayerThreeIcon} size={14} aria-hidden="true" />
                        View Projects
                    </Link>
                </div>
            </div>
        </PageWrapper>
    );
};

export default NotFound;
