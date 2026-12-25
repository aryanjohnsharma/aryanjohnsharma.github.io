// Tasteful zero-asset Web Audio API feedback engine.
// Reuses a single lazy AudioContext so browsers never exhaust context limits.

let sharedCtx = null;
let muted = false;

try {
    muted = localStorage.getItem('sfx-muted') === 'true';
} catch {
    muted = false;
}

const getContext = () => {
    try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return null;
        if (!sharedCtx || sharedCtx.state === 'closed') {
            sharedCtx = new AudioContextClass();
        }
        if (sharedCtx.state === 'suspended') {
            sharedCtx.resume().catch(() => {});
        }
        return sharedCtx;
    } catch {
        return null;
    }
};

export const isSoundMuted = () => muted;

export const setSoundMuted = (next) => {
    muted = Boolean(next);
    try {
        localStorage.setItem('sfx-muted', String(muted));
    } catch {
        // Ignore storage errors
    }
};

const playTone = (ctx, { type = 'sine', freq, endFreq, duration = 0.045, gain = 0.1, delay = 0 }) => {
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (endFreq && endFreq !== freq) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
    }

    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(gain, start + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.01);
};

/**
 * Plays a distinct, subtle synthesized UI sound.
 * @param {'nav' | 'soft' | 'toggle' | 'copy' | 'open' | 'close' | 'link'} variant
 */
export const playSound = (variant = 'nav') => {
    if (muted) return;
    const ctx = getContext();
    if (!ctx) return;

    switch (variant) {
        case 'soft':
            // Crisp filter/tab tap
            playTone(ctx, { type: 'triangle', freq: 520, endFreq: 420, duration: 0.035, gain: 0.07 });
            break;
        case 'toggle':
            // Tactile mechanical switch double-tick
            playTone(ctx, { type: 'triangle', freq: 340, endFreq: 560, duration: 0.04, gain: 0.08 });
            playTone(ctx, { type: 'sine', freq: 720, duration: 0.03, gain: 0.04, delay: 0.025 });
            break;
        case 'copy':
            // Clean two-note confirmation chime
            playTone(ctx, { type: 'sine', freq: 587.33, duration: 0.07, gain: 0.08 });
            playTone(ctx, { type: 'sine', freq: 880, duration: 0.11, gain: 0.07, delay: 0.055 });
            break;
        case 'open':
            // Subtle upward airy pop
            playTone(ctx, { type: 'sine', freq: 280, endFreq: 520, duration: 0.065, gain: 0.075 });
            break;
        case 'close':
            // Soft downward settle
            playTone(ctx, { type: 'sine', freq: 440, endFreq: 240, duration: 0.055, gain: 0.065 });
            break;
        case 'link':
            // Tiny crisp tick for outbound links
            playTone(ctx, { type: 'sine', freq: 620, endFreq: 500, duration: 0.03, gain: 0.055 });
            break;
        case 'nav':
        default:
            // Signature subtle press tone
            playTone(ctx, { type: 'sine', freq: 410, endFreq: 330, duration: 0.04, gain: 0.09 });
            break;
    }
};

// Default export kept for convenient compatibility
const playPressSound = () => playSound('nav');
export default playPressSound;
