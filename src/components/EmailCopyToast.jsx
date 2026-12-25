import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PikaIcon } from '@pikaicons/react';
import { CheckTickCircleIcon } from '@pikaicons/core-free';
import { EMAIL_ADDRESS, copyTextToClipboard } from '../utils/constants';
import { playSound } from '../utils/playPressSound';

const isTypingTarget = (target) => {
    if (!target) return false;
    const tag = target.tagName;
    return (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        target.isContentEditable
    );
};

const EmailCopyToast = () => {
    const [visible, setVisible] = useState(false);

    const triggerCopy = useCallback(async () => {
        const ok = await copyTextToClipboard(EMAIL_ADDRESS);
        if (ok) {
            playSound('copy');
            setVisible(true);
        }
    }, []);

    useEffect(() => {
        if (!visible) return;
        const timer = window.setTimeout(() => setVisible(false), 2400);
        return () => window.clearTimeout(timer);
    }, [visible]);

    useEffect(() => {
        const onKeyDown = (event) => {
            if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
            if (isTypingTarget(event.target)) return;
            if (event.key.toLowerCase() === 'e') {
                event.preventDefault();
                void triggerCopy();
            }
        };

        const onCustomCopy = () => {
            setVisible(true);
        };

        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('portfolio:email-copied', onCustomCopy);
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('portfolio:email-copied', onCustomCopy);
        };
    }, [triggerCopy]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="email-toast"
                >
                    <span className="email-toast-icon" aria-hidden="true">
                        <PikaIcon icon={CheckTickCircleIcon} size={14} />
                    </span>
                    <span className="email-toast-text">
                        Email copied <span className="email-toast-addr">{EMAIL_ADDRESS}</span>
                    </span>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default EmailCopyToast;
