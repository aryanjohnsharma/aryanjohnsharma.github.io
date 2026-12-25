import { motion } from 'framer-motion';
import { PikaIcon } from '@pikaicons/react';
import {
    LaptopIcon,
    CodeIcon,
    HeadphonesIcon,
    SpeakerOnIcon,
    LinkChainHorizontalIcon,
    VolumeTwoIcon,
    SparkleAi01Icon,
    PhotoImagePlusIcon,
    PaintBrushIcon,
} from '@pikaicons/core-free';
import PageWrapper from './PageWrapper';
import BrandIcon from './BrandIcon';
import useIsMobile from '../hooks/useIsMobile';
import { playSound } from '../utils/playPressSound';

// Monochrome currentColor marks for browsers without Simple Icons entries.
const HeliumBrowserIcon = () => (
    <svg role="img" viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d="M14.3081 22.2984 12 24l-2.3081-1.7016 1.0489-8.1189-6.5174 4.9661L1.5938 18l.321-2.8467L9.4808 12l-7.566-3.1533L1.5938 6l2.6296-1.1456 6.5174 4.9661-1.049-8.119L12 0l2.3081 1.7016-1.0488 8.1189 6.5173-4.9661L22.4062 6l-.321 2.8467L14.5192 12l7.566 3.1533.321 2.8467-2.6296 1.1456-6.5173-4.9661z" />
    </svg>
);

const SetupCard = ({ title, icon: Icon, items, delay, isMobile }) => (
    <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay }}
        className="glass-panel setup-card"
        style={{
            padding: isMobile ? '1.35rem' : '2rem',
            display: 'flex',
            flexDirection: 'column',
        }}
    >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '1.15rem' }}>
            <PikaIcon icon={Icon} size={isMobile ? 18 : 20} color="var(--accent)" aria-hidden="true" />
            <h2
                style={{
                    fontSize: isMobile ? '1.08rem' : '1.22rem',
                    fontWeight: 600,
                    fontFamily: 'var(--font-sans)',
                    color: 'var(--text-primary)',
                }}
            >
                <span
                    style={{
                        color: 'var(--text-muted)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        marginRight: '6px',
                    }}
                >
                    {'//'}
                </span>
                {title}
            </h2>
        </div>

        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem', color: 'var(--text-body)' }}>
            {items.map((item) => (
                <li
                    key={item.name}
                    style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.6rem',
                        lineHeight: 1.5,
                        fontSize: isMobile ? '0.84rem' : '0.92rem',
                        minWidth: 0,
                    }}
                >
                    <span
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flex: '0 0 18px',
                            width: '18px',
                            height: '18px',
                            marginTop: '0.12rem',
                            color: 'var(--accent)',
                        }}
                    >
                        {item.brandIcon ? (
                            <BrandIcon name={item.brandIcon} size={16} color="var(--accent)" />
                        ) : item.customIcon ? (
                            item.customIcon
                        ) : (
                            <PikaIcon icon={item.icon} size={16} color="currentColor" aria-hidden="true" />
                        )}
                    </span>
                    <span style={{ display: 'flex', flexWrap: 'wrap', gap: '0 0.35rem', minWidth: 0, overflowWrap: 'anywhere' }}>
                        <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{item.name}:</span>
                        {item.link ? (
                            <a
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => playSound('link')}
                                className="setup-item-link"
                            >
                                {item.desc}
                            </a>
                        ) : (
                            <span>{item.desc}</span>
                        )}
                    </span>
                </li>
            ))}
        </ul>
    </motion.div>
);

const hardware = [
    { name: 'Laptop', desc: 'MSI Alpha 15 (B5EX)', brandIcon: 'msi', link: 'https://www.msi.com/Laptop/Alpha-15-B5EX/Specification' },
    { name: 'Primary Phone', desc: 'Nothing Phone (3a)', brandIcon: 'nothing', link: 'https://in.nothing.tech/products/phone-3a' },
    { name: 'Secondary Phone', desc: 'Pixel 4a', brandIcon: 'google', link: 'https://www.gsmarena.com/google_pixel_4a-10123.php' },
    { name: 'Keyboard', desc: 'Redragon K617 Fizz', brandIcon: 'redragon', link: 'https://www.redragonzone.com/products/redragon-k617-fizz' },
    { name: 'Mouse', desc: 'Logitech G203', brandIcon: 'logitechg', link: 'https://www.logitechg.com/en-us/products/gaming-mice/g203-lightsync-rgb-gaming-mouse.910-005792.html' },
];

const devTools = [
    { name: 'Firefox-based', desc: 'Zen Browser', brandIcon: 'zenbrowser', link: 'https://zen-browser.app/' },
    { name: 'Chromium-based', desc: 'Helium Browser', customIcon: <HeliumBrowserIcon />, link: 'https://helium.computer/' },
    { name: 'VS Code', desc: 'Code editing', brandIcon: 'visualstudiocode', link: 'https://code.visualstudio.com/' },
    { name: 'IntelliJ IDEA', desc: 'Java & Kotlin', brandIcon: 'intellijidea', link: 'https://www.jetbrains.com/idea/' },
    { name: 'Eclipse IDE', desc: 'Java & C++', brandIcon: 'eclipseide', link: 'https://eclipseide.org/' },
    { name: 'NetBeans', desc: 'Java & PHP', brandIcon: 'apachenetbeanside', link: 'https://netbeans.apache.org/' },
    { name: 'GitHub Desktop', desc: 'Version control', brandIcon: 'github', link: 'https://desktop.github.com/' },
    { name: 'Figma', desc: 'UI/UX design', brandIcon: 'figma', link: 'https://www.figma.com/' },
];

const audio = [
    { name: 'Sony WH-CH720N', desc: 'Wireless ANC', brandIcon: 'sony' },
    { name: '7Hz Salnotes Zero', desc: 'Neutral IEMs', icon: HeadphonesIcon },
    { name: 'KZ ZSN PRO 2', desc: 'Hybrid IEMs', icon: HeadphonesIcon },
    { name: 'AUDIOCULAR D07', desc: 'Portable DAC', icon: SpeakerOnIcon },
    { name: 'NICEHCK BlackCat', desc: 'IEM Cable', icon: LinkChainHorizontalIcon },
    { name: 'Moondrop Spring Tips', desc: 'Eartips', icon: VolumeTwoIcon },
];

const creative = [
    { name: 'Adobe Photoshop', desc: 'Photo editing & design', brandIcon: 'adobephotoshop', link: 'https://www.adobe.com/products/photoshop.html' },
    { name: 'DaVinci Resolve', desc: 'Video editing & color', brandIcon: 'davinciresolve', link: 'https://www.blackmagicdesign.com/products/davinciresolve' },
    { name: 'Adobe Lightroom', desc: 'Photo grading & tuning', brandIcon: 'adobelightroom', link: 'https://lightroom.adobe.com/' },
    { name: 'Adobe Premiere Pro', desc: 'Timeline video edits', brandIcon: 'adobepremierepro', link: 'https://www.adobe.com/products/premiere.html' },
    { name: 'CapCut Desktop', desc: 'Quick social edits', brandIcon: 'capcut', link: 'https://www.capcut.com/' },
    { name: 'Topaz Video AI', desc: 'AI video upscaling', icon: SparkleAi01Icon, link: 'https://www.topazlabs.com/topaz-video-ai' },
    { name: 'Topaz Photo AI', desc: 'Image enhancement', icon: PhotoImagePlusIcon, link: 'https://www.topazlabs.com/topaz-photo-ai' },
    { name: 'Runway ML', desc: 'AI video tools', icon: SparkleAi01Icon, link: 'https://runwayml.com/' },
    { name: 'HandBrake', desc: 'Video compression', brandIcon: 'handbrake', link: 'https://handbrake.fr/' },
];

const Setup = () => {
    const isMobile = useIsMobile();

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
                    justifyContent: 'center',
                    borderBottom: '1px solid var(--border-line)',
                }}
            >
                <h1
                    style={{
                        fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                        color: 'var(--text-primary)',
                        letterSpacing: '-0.03em',
                        fontWeight: 700,
                        marginBottom: '0.75rem',
                    }}
                >
                    My Setup.
                </h1>
                <p
                    style={{
                        maxWidth: '600px',
                        fontFamily: 'var(--font-mono)',
                        letterSpacing: '0.3px',
                        lineHeight: 1.6,
                        fontSize: isMobile ? '0.85rem' : '0.95rem',
                        color: 'var(--text-body)',
                    }}
                >
                    Hardware <span style={{ color: 'var(--accent)', fontWeight: 700 }}>&amp;&amp;</span> software I keep in my toolbox.
                </p>
            </div>

            <div className="panel" style={{ padding: isMobile ? '1rem' : '1.5rem' }}>
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(320px, 1fr))',
                        gap: '1rem',
                    }}
                >
                    <SetupCard title="Hardware" icon={LaptopIcon} items={hardware} delay={0.04} isMobile={isMobile} />
                    <SetupCard title="Dev Tools" icon={CodeIcon} items={devTools} delay={0.08} isMobile={isMobile} />
                    <SetupCard title="Audio Gear" icon={HeadphonesIcon} items={audio} delay={0.12} isMobile={isMobile} />
                    <SetupCard title="Creative Tools" icon={PaintBrushIcon} items={creative} delay={0.16} isMobile={isMobile} />
                </div>
            </div>
        </PageWrapper>
    );
};

export default Setup;
