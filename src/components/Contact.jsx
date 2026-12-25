import { motion, AnimatePresence } from 'framer-motion';
import { useMemo, useRef, useState, useEffect } from 'react';
import { PikaIcon } from '@pikaicons/react';
import {
    MapPinIcon,
    EnvelopeIcon,
    CopyIcon,
    CheckTickCircleIcon,
    MultipleCrossCancelIcon,
} from '@pikaicons/core-free';
import { QRCodeSVG } from 'qrcode.react';
import PageWrapper from './PageWrapper';
import BorderGlow from './BorderGlow';
import BrandIcon from './BrandIcon';
import useIsMobile from '../hooks/useIsMobile';
import { useTheme } from '../context/ThemeContext';
import {
    EMAIL_ADDRESS,
    UPI_ID,
    UPI_PAYEE_NAME,
    CAL_LINK,
    CAL_NAMESPACE,
    copyTextToClipboard,
} from '../utils/constants';
import { playSound } from '../utils/playPressSound';

const GLOW_COLOR = '24 100 50';
const GRADIENT_COLORS = ['#FF6A00', '#FF8C33', '#FFB366'];
const BG_DARK = '#0b0b0c';
const BG_LIGHT = '#f7f4ee';

const UPI_NOTE = 'Buy Aryan a Diet Coke';
const UPI_AMOUNTS = [null, 40, 80, 150];

const buildUpiUrl = (amount = null) => {
    const params = new URLSearchParams({
        pa: UPI_ID,
        pn: UPI_PAYEE_NAME,
        tn: UPI_NOTE,
        cu: 'INR',
    });
    if (amount !== null) params.set('am', String(amount));
    return `upi://pay?${params.toString()}`;
};

const socialLinks = [
    { href: 'https://github.com/aryanjohnsharma', brandIcon: 'github', label: 'GitHub' },
    { href: 'https://linkedin.com/in/aryanjohnsharma', brandIcon: 'linkedin', label: 'LinkedIn' },
    { href: 'https://www.youtube.com/channel/UCeFsH_IUT8z6r3txk1JDwgA', brandIcon: 'youtube', label: 'YouTube' },
    { href: 'https://x.com/aryanjohnsharma', brandIcon: 'x', label: 'X' },
    { href: 'https://www.fiverr.com/s/61z5wwX', brandIcon: 'fiverr', label: 'Fiverr' },
    {
        href: 'https://signal.me/#eu/DotlTZjESTGpeLRaWfriysKBF5ZbSsqkFXoMK26N9it0fnMk49tPTqsmO1BxXzhP',
        brandIcon: 'signal',
        label: 'Signal',
    },
];

const QRLightbox = ({ isOpen, onClose, isDark, returnFocusRef }) => {
    const [amount, setAmount] = useState(null);
    const [copiedUpi, setCopiedUpi] = useState(false);
    const closeBtnRef = useRef(null);
    const upiUrl = useMemo(() => buildUpiUrl(amount), [amount]);

    useEffect(() => {
        if (!isOpen) return;
        const previousOverflow = document.body.style.overflow;
        const triggerEl = returnFocusRef?.current;
        document.body.style.overflow = 'hidden';
        closeBtnRef.current?.focus();

        const handleKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleKey);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', handleKey);
            triggerEl?.focus();
        };
    }, [isOpen, onClose, returnFocusRef]);

    const handleCopyUpi = async () => {
        const ok = await copyTextToClipboard(UPI_ID);
        if (!ok) return;
        playSound('copy');
        setCopiedUpi(true);
        window.setTimeout(() => setCopiedUpi(false), 2000);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="upi-modal-title"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={onClose}
                    className="upi-lightbox-overlay"
                >
                    <motion.div
                        initial={{ scale: 0.92, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.92, opacity: 0 }}
                        transition={{ type: 'spring', damping: 26, stiffness: 320 }}
                        onClick={(e) => e.stopPropagation()}
                        className="upi-lightbox-card"
                    >
                        <div className="upi-lightbox-header">
                            <span className="upi-badge">
                                <span className="upi-badge-dot" aria-hidden="true" />
                                Diet Coke Fund
                            </span>
                            <button
                                ref={closeBtnRef}
                                type="button"
                                onClick={onClose}
                                aria-label="Close UPI QR code"
                                className="upi-close-btn"
                            >
                                <PikaIcon icon={MultipleCrossCancelIcon} size={18} aria-hidden="true" />
                            </button>
                        </div>

                        <div>
                            <h2 id="upi-modal-title" className="upi-modal-title">
                                Buy me a Diet Coke
                            </h2>
                            <p className="upi-modal-subtitle">
                                Scan with GPay, PhonePe, Paytm, or any UPI app.
                            </p>
                        </div>

                        <div
                            style={{
                                backgroundColor: isDark ? '#ffffff' : '#ffffff',
                                padding: '12px',
                                display: 'inline-flex',
                                lineHeight: 0,
                                border: '1px solid var(--border-line)',
                            }}
                        >
                            <QRCodeSVG
                                value={upiUrl}
                                size={220}
                                level="M"
                                bgColor="#ffffff"
                                fgColor="#111111"
                            />
                        </div>

                        <div className="upi-amounts" role="group" aria-label="Optional amount">
                            {UPI_AMOUNTS.map((value) => (
                                <button
                                    key={value ?? 'any'}
                                    type="button"
                                    aria-pressed={amount === value}
                                    className={`filter-btn${amount === value ? ' active' : ''}`}
                                    onClick={() => {
                                        playSound('soft');
                                        setAmount(value);
                                    }}
                                >
                                    {value === null ? 'Any' : `₹${value}`}
                                </button>
                            ))}
                        </div>

                        <div className="upi-id-row">
                            <code>{UPI_ID}</code>
                            <button
                                type="button"
                                className="upi-copy-btn"
                                onClick={handleCopyUpi}
                            >
                                <PikaIcon icon={copiedUpi ? CheckTickCircleIcon : CopyIcon} size={13} aria-hidden="true" />
                                {copiedUpi ? 'Copied' : 'Copy'}
                            </button>
                        </div>

                        <a
                            href={upiUrl}
                            className="btn-primary"
                            style={{ width: '100%', justifyContent: 'center' }}
                            onClick={() => playSound('link')}
                        >
                            Open in UPI app{amount !== null ? ` · ₹${amount}` : ''}
                        </a>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

const Contact = () => {
    const isMobile = useIsMobile();
    const { isDark } = useTheme();
    const [qrOpen, setQrOpen] = useState(false);
    const [emailCopied, setEmailCopied] = useState(false);
    const qrTriggerRef = useRef(null);

    const cardBg = isDark ? BG_DARK : BG_LIGHT;
    const qrSize = isMobile ? 132 : 148;
    const baseUpiUrl = useMemo(() => buildUpiUrl(null), []);

    const handleCopyEmail = async () => {
        const ok = await copyTextToClipboard(EMAIL_ADDRESS);
        if (!ok) return;
        playSound('copy');
        setEmailCopied(true);
        window.dispatchEvent(new CustomEvent('portfolio:email-copied'));
        window.setTimeout(() => setEmailCopied(false), 2000);
    };

    return (
        <PageWrapper>
            <div style={{ paddingTop: isMobile ? '78px' : '96px' }} />
            <div className="pattern-separator" />

            <div
                className="panel"
                style={{
                    padding: '2rem 1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                    borderBottom: '1px solid var(--border-line)',
                }}
            >
                <h1
                    style={{
                        fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                        color: 'var(--text-primary)',
                        letterSpacing: '-0.03em',
                        fontWeight: 700,
                    }}
                >
                    Contact.
                </h1>
                <p
                    style={{
                        maxWidth: '600px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: isMobile ? '0.85rem' : '0.95rem',
                        color: 'var(--text-body)',
                        lineHeight: 1.6,
                    }}
                >
                    Open for freelance builds, collaborations, and video editing <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{'//'}</span> reply fast.
                </p>
            </div>

            <div className="panel" style={{ padding: isMobile ? '1rem' : '1.5rem' }}>
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: isMobile ? '1fr' : '1fr auto',
                        gap: '1rem',
                    }}
                >
                    {/* Contact Surface — email spotlight, channels, location */}
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.04 }}
                        style={{ display: 'flex' }}
                    >
                        <BorderGlow
                            edgeSensitivity={7}
                            glowColor={GLOW_COLOR}
                            backgroundColor={cardBg}
                            borderRadius={0}
                            glowRadius={46}
                            glowIntensity={isDark ? 0.8 : 0.45}
                            coneSpread={13}
                            colors={GRADIENT_COLORS}
                            className="contact-card-fill"
                        >
                            <div
                                style={{
                                    padding: isMobile ? '1.25rem' : '1.65rem',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    height: '100%',
                                    gap: '1.35rem',
                                }}
                            >
                                {/* Direct Email Spotlight */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    <h2
                                        style={{
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.78rem',
                                            color: 'var(--text-muted)',
                                            letterSpacing: '1px',
                                            textTransform: 'uppercase',
                                            fontWeight: 500,
                                        }}
                                    >
                                        {'//'} Direct Email
                                    </h2>

                                    <div className="contact-email-box">
                                        <span className="contact-email-text">
                                            <BrandIcon name="gmail" size={16} color="var(--accent)" />
                                            <code>{EMAIL_ADDRESS}</code>
                                        </span>
                                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                            <a
                                                href={`mailto:${EMAIL_ADDRESS}`}
                                                onClick={() => playSound('link')}
                                                className="btn-primary"
                                                style={{ padding: '0.55rem 0.95rem' }}
                                            >
                                                <PikaIcon icon={EnvelopeIcon} size={13} aria-hidden="true" />
                                                Email Me
                                            </a>
                                            <button
                                                type="button"
                                                onClick={handleCopyEmail}
                                                className="btn-secondary"
                                                style={{ padding: '0.55rem 0.95rem' }}
                                            >
                                                <PikaIcon icon={emailCopied ? CheckTickCircleIcon : CopyIcon} size={13} aria-hidden="true" />
                                                {emailCopied ? 'Copied!' : 'Copy'}
                                            </button>
                                        </div>
                                    </div>

                                    <blockquote className="email-kbd-quote">
                                        {isMobile ? (
                                            <>
                                                Tap copy above — I&apos;m super active and reply fast.
                                            </>
                                        ) : (
                                            <>
                                                Tip: press <kbd>E</kbd> anywhere on the site to copy my email — I&apos;m super active!
                                            </>
                                        )}
                                    </blockquote>
                                </div>

                                {/* Open Channels */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    <h2
                                        style={{
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.78rem',
                                            color: 'var(--text-muted)',
                                            letterSpacing: '1px',
                                            textTransform: 'uppercase',
                                            fontWeight: 500,
                                        }}
                                    >
                                        {'//'} Open Channels
                                    </h2>

                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                        <div className="contact-pill contact-pill-static">
                                            <PikaIcon icon={MapPinIcon} size={14} color="var(--accent)" aria-hidden="true" />
                                            <span>Dhanbad, IN</span>
                                        </div>

                                        {socialLinks.map((link) => (
                                            <a
                                                key={link.label}
                                                href={link.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                onClick={() => playSound('link')}
                                                aria-label={link.label}
                                                className="contact-pill"
                                            >
                                                <BrandIcon name={link.brandIcon} size={14} color="currentColor" />
                                                <span>{link.label}</span>
                                            </a>
                                        ))}

                                        {/* Opens the already-loaded Cal.com embed modal directly */}
                                        <button
                                            type="button"
                                            onClick={() => playSound('open')}
                                            data-cal-namespace={CAL_NAMESPACE}
                                            data-cal-link={CAL_LINK}
                                            data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
                                            className="contact-pill contact-pill-accent"
                                        >
                                            <BrandIcon name="caldotcom" size={14} color="currentColor" />
                                            <span>Book a call</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </BorderGlow>
                    </motion.div>

                    {/* QR Card — real accessible button */}
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        style={{ display: 'flex' }}
                    >
                        <BorderGlow
                            edgeSensitivity={7}
                            glowColor={GLOW_COLOR}
                            backgroundColor={cardBg}
                            borderRadius={0}
                            glowRadius={46}
                            glowIntensity={isDark ? 0.8 : 0.45}
                            coneSpread={13}
                            colors={GRADIENT_COLORS}
                            className="contact-card-fill"
                        >
                            <button
                                ref={qrTriggerRef}
                                type="button"
                                onClick={() => {
                                    playSound('open');
                                    setQrOpen(true);
                                }}
                                aria-label="Enlarge UPI QR code to buy Aryan a Diet Coke"
                                className="contact-qr-btn"
                            >
                                <span
                                    style={{
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: isMobile ? '1rem' : '1.08rem',
                                        marginBottom: '0.75rem',
                                        color: 'var(--text-primary)',
                                        fontWeight: 600,
                                    }}
                                >
                                    Buy me a Diet Coke
                                </span>
                                <span
                                    style={{
                                        backgroundColor: '#ffffff',
                                        padding: '8px',
                                        display: 'inline-flex',
                                        lineHeight: 0,
                                        border: '1px solid var(--border-line)',
                                    }}
                                >
                                    <QRCodeSVG
                                        value={baseUpiUrl}
                                        size={qrSize}
                                        level="M"
                                        bgColor="#ffffff"
                                        fgColor="#111111"
                                    />
                                </span>
                                <span
                                    style={{
                                        color: 'var(--text-muted)',
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '0.68rem',
                                        marginTop: '0.6rem',
                                        letterSpacing: '0.4px',
                                    }}
                                >
                                    {UPI_ID}
                                </span>
                                <span
                                    style={{
                                        color: 'var(--accent)',
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '0.64rem',
                                        marginTop: '0.3rem',
                                        letterSpacing: '1px',
                                        textTransform: 'uppercase',
                                    }}
                                >
                                    Tap to enlarge &amp; tip
                                </span>
                            </button>
                        </BorderGlow>
                    </motion.div>
                </div>
            </div>

            <QRLightbox
                isOpen={qrOpen}
                onClose={() => {
                    playSound('close');
                    setQrOpen(false);
                }}
                isDark={isDark}
                returnFocusRef={qrTriggerRef}
            />
        </PageWrapper>
    );
};

export default Contact;
