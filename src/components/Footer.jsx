import BrandIcon from './BrandIcon';
import { EMAIL_ADDRESS } from '../utils/constants';
import { playSound } from '../utils/playPressSound';

const socialLinks = [
    { href: 'https://github.com/aryanjohnsharma', brandIcon: 'github', label: 'GitHub', external: true },
    { href: 'https://linkedin.com/in/aryanjohnsharma', brandIcon: 'linkedin', label: 'LinkedIn', external: true },
    { href: 'https://www.youtube.com/channel/UCeFsH_IUT8z6r3txk1JDwgA', brandIcon: 'youtube', label: 'YouTube', external: true },
    { href: 'https://x.com/aryanjohnsharma', brandIcon: 'x', label: 'X (Twitter)', external: true },
    { href: 'https://www.fiverr.com/s/61z5wwX', brandIcon: 'fiverr', label: 'Fiverr', external: true },
    {
        href: 'https://signal.me/#eu/DotlTZjESTGpeLRaWfriysKBF5ZbSsqkFXoMK26N9it0fnMk49tPTqsmO1BxXzhP',
        brandIcon: 'signal',
        label: 'Signal',
        external: true,
    },
    { href: `mailto:${EMAIL_ADDRESS}`, brandIcon: 'gmail', label: 'Email', external: false },
];

const techStack = [
    { name: 'React', brandIcon: 'react' },
    { name: 'Vite', brandIcon: 'vite' },
    { name: 'GitHub Pages', brandIcon: 'github' },
];

const Footer = ({ hideSocials = false }) => {
    const currentYear = new Date().getFullYear();

    return (
        <>
            <div className="page-container">
                <div className="pattern-separator" />
            </div>
            <footer className="footer-container">
                <div className="footer-content">
                    <div className={`footer-grid${hideSocials ? ' footer-grid-single' : ''}`}>
                        {!hideSocials && (
                            <div className="footer-col footer-col-socials">
                                <div className="footer-social-links">
                                    {socialLinks.map((link) => (
                                        <a
                                            key={link.label}
                                            href={link.href}
                                            target={link.external ? '_blank' : undefined}
                                            rel={link.external ? 'noopener noreferrer' : undefined}
                                            onClick={() => playSound('link')}
                                            aria-label={link.label}
                                            title={link.label}
                                            className="footer-social-link"
                                        >
                                            <span className="footer-social-icon">
                                                <BrandIcon name={link.brandIcon} size={22} color="currentColor" />
                                            </span>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className={`footer-col footer-col-tech${hideSocials ? ' footer-col-center' : ''}`}>
                            <div className={`footer-tech-stack${hideSocials ? ' footer-tech-stack-row' : ''}`}>
                                {techStack.map((tech) => (
                                    <div key={tech.name} className="footer-tech-item">
                                        <BrandIcon name={tech.brandIcon} size={15} color="var(--text-muted)" className="tech-icon" />
                                        <span className="footer-tech-name">{tech.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <p className="footer-copyright">
                            Copyright © {currentYear}{' '}
                            <a
                                href="https://github.com/aryanjohnsharma"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => playSound('link')}
                            >
                                Aryan Sharma
                            </a>
                            . All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default Footer;
