// Wordmark-style SVGs look tiny inside a 1:1 square mask — give them horizontal room.
const WIDE_ICONS = new Set(['fiverr', 'caldotcom', 'sony', 'mysql']);

// Renders any SVG in /public/assets/icons/ as a crisp monochrome mask in currentColor,
// so every brand/software mark adapts automatically to dark/light mode and --accent.
const BrandIcon = ({ name, size = 18, color = 'currentColor', className = '', title, style = {} }) => {
    const src = `/assets/icons/${name}.svg`;
    const isWide = WIDE_ICONS.has(name);
    const width = isWide ? Math.round(size * 1.9) : size;

    return (
        <span
            role={title ? 'img' : undefined}
            aria-label={title}
            aria-hidden={title ? undefined : 'true'}
            title={title}
            className={`brand-icon ${className}`.trim()}
            style={{
                display: 'inline-block',
                width,
                height: size,
                flexShrink: 0,
                backgroundColor: color,
                WebkitMaskImage: `url(${src})`,
                maskImage: `url(${src})`,
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
                maskPosition: 'center',
                WebkitMaskSize: 'contain',
                maskSize: 'contain',
                ...style,
            }}
        />
    );
};

export default BrandIcon;
