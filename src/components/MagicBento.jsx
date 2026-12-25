import { useRef, useEffect, useCallback } from 'react';
import useIsMobile from '../hooks/useIsMobile';
import './MagicBento.css';

const DEFAULT_SPOTLIGHT_RADIUS = 300;
const DEFAULT_GLOW_COLOR = '255, 106, 0';

const calculateSpotlightValues = (radius) => ({
    proximity: radius * 0.5,
    fadeDistance: radius * 0.75,
});

const updateCardGlowProperties = (card, mouseX, mouseY, glow, radius) => {
    const rect = card.getBoundingClientRect();
    const relativeX = ((mouseX - rect.left) / Math.max(1, rect.width)) * 100;
    const relativeY = ((mouseY - rect.top) / Math.max(1, rect.height)) * 100;

    card.style.setProperty('--glow-x', `${relativeX}%`);
    card.style.setProperty('--glow-y', `${relativeY}%`);
    card.style.setProperty('--glow-intensity', glow.toString());
    card.style.setProperty('--glow-radius', `${radius}px`);
};

export const MagicCard = ({
    children,
    className = '',
    disableAnimations = false,
    style,
    glowColor = DEFAULT_GLOW_COLOR,
    enableTilt = true,
    clickEffect = true,
    enableMagnetism = true,
    enableStars = false,
    enableBorderGlow = true,
}) => {
    const cardRef = useRef(null);
    const rafRef = useRef(0);
    const isMobile = useIsMobile();
    const animationsDisabled = disableAnimations || isMobile;

    const resetTransform = useCallback(() => {
        const el = cardRef.current;
        if (!el) return;
        el.style.transition = 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)';
        el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0px, 0px, 0px)';
    }, []);

    useEffect(() => {
        if (animationsDisabled || !cardRef.current) return;
        const element = cardRef.current;

        const handleMouseMove = (e) => {
            if (!enableTilt && !enableMagnetism) return;
            if (rafRef.current) return;

            const clientX = e.clientX;
            const clientY = e.clientY;
            rafRef.current = requestAnimationFrame(() => {
                rafRef.current = 0;
                const rect = element.getBoundingClientRect();
                const x = clientX - rect.left;
                const y = clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = enableTilt ? ((y - centerY) / Math.max(1, centerY)) * -2.2 : 0;
                const rotateY = enableTilt ? ((x - centerX) / Math.max(1, centerX)) * 2.2 : 0;
                const magnetX = enableMagnetism ? (x - centerX) * 0.015 : 0;
                const magnetY = enableMagnetism ? (y - centerY) * 0.015 : 0;

                element.style.transition = 'transform 0.08s ease-out';
                element.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(${magnetX.toFixed(2)}px, ${magnetY.toFixed(2)}px, 0px)`;
            });
        };

        const handleMouseLeave = () => {
            if (rafRef.current) {
                cancelAnimationFrame(rafRef.current);
                rafRef.current = 0;
            }
            resetTransform();
        };

        const handleClick = (e) => {
            if (!clickEffect) return;
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const maxDistance = Math.max(
                Math.hypot(x, y),
                Math.hypot(x - rect.width, y),
                Math.hypot(x, y - rect.height),
                Math.hypot(x - rect.width, y - rect.height)
            );

            const ripple = document.createElement('span');
            ripple.className = 'magic-ripple';
            ripple.style.cssText = `
                position: absolute;
                width: ${maxDistance * 2}px;
                height: ${maxDistance * 2}px;
                border-radius: 50%;
                background: radial-gradient(circle, rgba(${glowColor}, 0.18) 0%, rgba(${glowColor}, 0.06) 35%, transparent 70%);
                left: ${x - maxDistance}px;
                top: ${y - maxDistance}px;
                pointer-events: none;
                z-index: 2;
                transform: scale(0);
                opacity: 1;
            `;
            element.appendChild(ripple);

            const anim = ripple.animate(
                [
                    { transform: 'scale(0)', opacity: 1 },
                    { transform: 'scale(1)', opacity: 0 },
                ],
                { duration: 650, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
            );
            anim.onfinish = () => ripple.remove();
        };

        element.addEventListener('mousemove', handleMouseMove, { passive: true });
        element.addEventListener('mouseleave', handleMouseLeave);
        element.addEventListener('click', handleClick);

        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            element.removeEventListener('mousemove', handleMouseMove);
            element.removeEventListener('mouseleave', handleMouseLeave);
            element.removeEventListener('click', handleClick);
        };
    }, [animationsDisabled, enableTilt, enableMagnetism, clickEffect, glowColor, resetTransform]);

    const baseClassName = `magic-bento-card ${enableBorderGlow ? 'magic-bento-card--border-glow' : ''} ${className}`;

    return (
        <div
            ref={cardRef}
            className={`${baseClassName} ${enableStars ? 'particle-container' : ''}`.trim()}
            style={{
                ...style,
                position: 'relative',
                overflow: 'hidden',
                '--glow-color': glowColor,
                willChange: animationsDisabled ? undefined : 'transform',
            }}
        >
            {children}
        </div>
    );
};

export const GlobalSpotlight = ({
    gridRef,
    disableAnimations = false,
    enabled = true,
    spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS,
    glowColor = DEFAULT_GLOW_COLOR,
}) => {
    const rafRef = useRef(0);
    const isMobile = useIsMobile();
    const animationsDisabled = disableAnimations || isMobile;

    useEffect(() => {
        if (animationsDisabled || !gridRef?.current || !enabled) return;

        const grid = gridRef.current;
        const spotlight = document.createElement('div');
        spotlight.className = 'global-spotlight';
        spotlight.style.cssText = `
            position: absolute;
            width: 560px;
            height: 560px;
            border-radius: 50%;
            pointer-events: none;
            background: radial-gradient(circle,
                rgba(${glowColor}, 0.14) 0%,
                rgba(${glowColor}, 0.06) 22%,
                rgba(${glowColor}, 0.02) 45%,
                transparent 70%
            );
            z-index: 1;
            opacity: 0;
            transform: translate(-50%, -50%);
            transition: opacity 0.25s ease;
        `;
        // Scoped inside the grid container so it never washes over the navbar or fixed widgets.
        grid.appendChild(spotlight);

        const handleMouseMove = (e) => {
            if (rafRef.current) return;
            const clientX = e.clientX;
            const clientY = e.clientY;

            rafRef.current = requestAnimationFrame(() => {
                rafRef.current = 0;
                const rect = grid.getBoundingClientRect();
                const mouseInside =
                    clientX >= rect.left &&
                    clientX <= rect.right &&
                    clientY >= rect.top &&
                    clientY <= rect.bottom;

                const cards = grid.querySelectorAll('.magic-bento-card');
                if (!mouseInside) {
                    spotlight.style.opacity = '0';
                    cards.forEach((card) => card.style.setProperty('--glow-intensity', '0'));
                    return;
                }

                const { proximity, fadeDistance } = calculateSpotlightValues(spotlightRadius);
                let minDistance = Infinity;

                cards.forEach((card) => {
                    const cardRect = card.getBoundingClientRect();
                    const centerX = cardRect.left + cardRect.width / 2;
                    const centerY = cardRect.top + cardRect.height / 2;
                    const distance = Math.max(
                        0,
                        Math.hypot(clientX - centerX, clientY - centerY) -
                            Math.max(cardRect.width, cardRect.height) / 2
                    );
                    minDistance = Math.min(minDistance, distance);

                    let glowIntensity = 0;
                    if (distance <= proximity) glowIntensity = 1;
                    else if (distance <= fadeDistance) {
                        glowIntensity = (fadeDistance - distance) / (fadeDistance - proximity);
                    }
                    updateCardGlowProperties(card, clientX, clientY, glowIntensity, spotlightRadius);
                });

                spotlight.style.left = `${clientX - rect.left}px`;
                spotlight.style.top = `${clientY - rect.top}px`;
                spotlight.style.opacity =
                    minDistance <= proximity
                        ? '0.75'
                        : minDistance <= fadeDistance
                            ? String(((fadeDistance - minDistance) / (fadeDistance - proximity)) * 0.75)
                            : '0';
            });
        };

        const handleMouseLeave = () => {
            spotlight.style.opacity = '0';
            grid.querySelectorAll('.magic-bento-card').forEach((card) =>
                card.style.setProperty('--glow-intensity', '0')
            );
        };

        document.addEventListener('mousemove', handleMouseMove, { passive: true });
        document.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseleave', handleMouseLeave);
            spotlight.remove();
        };
    }, [gridRef, animationsDisabled, enabled, spotlightRadius, glowColor]);

    return null;
};
