import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ROUTE_TITLES = {
    '/': 'Aryan Sharma | Portfolio',
    '/projects': 'Projects | Aryan Sharma',
    '/skills': 'Skills | Aryan Sharma',
    '/setup': 'Setup | Aryan Sharma',
    '/contact': 'Contact | Aryan Sharma',
};

const ScrollToTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'auto' });
        document.title = ROUTE_TITLES[pathname] || 'Not Found | Aryan Sharma';
    }, [pathname]);

    return null;
};

export default ScrollToTop;
