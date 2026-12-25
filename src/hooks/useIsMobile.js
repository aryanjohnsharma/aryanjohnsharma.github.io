import { useState, useEffect } from 'react';

const getMatches = (breakpoint) => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth <= breakpoint;
};

const useIsMobile = (breakpoint = 768) => {
    const [isMobile, setIsMobile] = useState(() => getMatches(breakpoint));

    useEffect(() => {
        const mq = window.matchMedia(`(max-width: ${breakpoint}px)`);
        const update = () => setIsMobile(mq.matches);
        update();
        if (mq.addEventListener) {
            mq.addEventListener('change', update);
            return () => mq.removeEventListener('change', update);
        }
        mq.addListener(update);
        return () => mq.removeListener(update);
    }, [breakpoint]);

    return isMobile;
};

export default useIsMobile;
