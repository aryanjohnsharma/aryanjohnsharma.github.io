import { getCalApi } from '@calcom/embed-react';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { PikaIcon } from '@pikaicons/react';
import { CalendarIcon } from '@pikaicons/core-free';
import { useTheme } from '../context/ThemeContext';
import useIsMobile from '../hooks/useIsMobile';
import { CAL_LINK, CAL_NAMESPACE, CAL_CONFIG } from '../utils/constants';
import { playSound } from '../utils/playPressSound';

const CalWidget = () => {
    const { isDark } = useTheme();
    const isMobile = useIsMobile();

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const cal = await getCalApi({
                    namespace: CAL_NAMESPACE,
                    embedJsUrl: 'https://app.cal.com/embed/embed.js',
                });
                if (cancelled) return;
                if (window.Cal) {
                    window.Cal.config = window.Cal.config || {};
                    window.Cal.config.forwardQueryParams = true;
                    window.Cal('init', CAL_NAMESPACE, { origin: 'https://app.cal.com' });
                }
                cal('ui', {
                    hideEventTypeDetails: false,
                    layout: 'month_view',
                    theme: isDark ? 'dark' : 'light',
                    styles: { branding: { brandColor: '#FF6A00' } },
                });
            } catch {
                // Gracefully ignore if Cal.com embed is blocked by an ad blocker
            }
        })();
        return () => {
            cancelled = true;
        };
    }, [isDark]);

    return (
        <motion.button
            type="button"
            aria-label="Book a discovery call"
            title="Book a discovery call"
            onClick={() => playSound('open')}
            data-cal-namespace={CAL_NAMESPACE}
            data-cal-link={CAL_LINK}
            data-cal-config={CAL_CONFIG}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            className="floating-widget-btn floating-widget-cal"
        >
            <PikaIcon icon={CalendarIcon} size={isMobile ? 18 : 20} aria-hidden="true" />
        </motion.button>
    );
};

export default CalWidget;
