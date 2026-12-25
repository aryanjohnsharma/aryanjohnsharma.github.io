import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PikaIcon } from '@pikaicons/react';
import { MultipleCrossCancelIcon, ExternalLinkSquareIcon } from '@pikaicons/core-free';
import BrandIcon from './BrandIcon';
import useIsMobile from '../hooks/useIsMobile';
import { SPOTIFY_USER } from '../utils/constants';
import { playSound } from '../utils/playPressSound';

const SPOTIFY_IMG_URL = `https://spotify-recently-played-readme.vercel.app/api?user=${SPOTIFY_USER}&count=7`;
const SPOTIFY_PROFILE_URL = `https://open.spotify.com/user/${SPOTIFY_USER}`;

const SpotifyWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [status, setStatus] = useState('idle'); // idle | loading | loaded | error
    const isMobile = useIsMobile();
    const wrapperRef = useRef(null);

    // Lazy-load only when opened the first time (avoids extra network call on every visit).
    useEffect(() => {
        if (!isOpen || status === 'loaded') return;
        setStatus('loading');
    }, [isOpen, status]);

    // Close on Escape or outside click.
    useEffect(() => {
        if (!isOpen) return;

        const onKeyDown = (e) => {
            if (e.key === 'Escape') {
                playSound('close');
                setIsOpen(false);
            }
        };

        const onPointerDown = (e) => {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                playSound('close');
                setIsOpen(false);
            }
        };

        document.addEventListener('keydown', onKeyDown);
        document.addEventListener('pointerdown', onPointerDown);
        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.removeEventListener('pointerdown', onPointerDown);
        };
    }, [isOpen]);

    const toggleOpen = () => {
        const next = !isOpen;
        playSound(next ? 'open' : 'close');
        setIsOpen(next);
    };

    return (
        <div ref={wrapperRef}>
            <motion.button
                type="button"
                aria-label={isOpen ? 'Close Spotify widget' : 'Open Spotify recently played'}
                aria-expanded={isOpen}
                aria-controls="spotify-popover"
                title={isOpen ? 'Close Spotify' : 'Recently played on Spotify'}
                onClick={toggleOpen}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                className={`floating-widget-btn floating-widget-spotify${isOpen ? ' is-open' : ''}`}
            >
                <BrandIcon name="spotify" size={isMobile ? 18 : 20} color="currentColor" />
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id="spotify-popover"
                        role="region"
                        aria-label="Spotify recently played tracks"
                        initial={{ opacity: 0, y: isMobile ? -10 : 12, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: isMobile ? -8 : 10, scale: 0.96 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="spotify-popover"
                    >
                        <div className="spotify-popover-header">
                            <span className="spotify-popover-title">
                                <span className="spotify-live-dot" aria-hidden="true" />
                                <BrandIcon name="spotify" size={13} color="var(--accent)" />
                                Recently Played
                            </span>
                            <button
                                type="button"
                                className="spotify-popover-close"
                                aria-label="Close Spotify widget"
                                onClick={() => {
                                    playSound('close');
                                    setIsOpen(false);
                                }}
                            >
                                <PikaIcon icon={MultipleCrossCancelIcon} size={14} aria-hidden="true" />
                            </button>
                        </div>

                        <div className="spotify-popover-body">
                            {status !== 'error' && (
                                <img
                                    src={SPOTIFY_IMG_URL}
                                    alt="Aryan's recently played tracks on Spotify"
                                    onLoad={() => setStatus('loaded')}
                                    onError={() => setStatus('error')}
                                    style={{
                                        display: status === 'loaded' ? 'block' : 'none',
                                        width: '100%',
                                        height: 'auto',
                                    }}
                                />
                            )}

                            {(status === 'idle' || status === 'loading') && (
                                <div className="spotify-state-box">
                                    <BrandIcon name="spotify" size={22} color="var(--accent)" />
                                    <span>Loading recent tracks...</span>
                                </div>
                            )}

                            {status === 'error' && (
                                <div className="spotify-state-box">
                                    <BrandIcon name="spotify" size={22} color="var(--text-muted)" />
                                    <span>Couldn&apos;t reach the live Spotify feed right now.</span>
                                    <button
                                        type="button"
                                        className="filter-btn"
                                        onClick={() => {
                                            playSound('soft');
                                            setStatus('loading');
                                        }}
                                    >
                                        Retry
                                    </button>
                                </div>
                            )}
                        </div>

                        <a
                            href={SPOTIFY_PROFILE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => playSound('link')}
                            className="spotify-popover-footer"
                        >
                            <span>Open Spotify profile</span>
                            <PikaIcon icon={ExternalLinkSquareIcon} size={13} aria-hidden="true" />
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SpotifyWidget;
