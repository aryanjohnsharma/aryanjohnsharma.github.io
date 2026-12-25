// Add new shipped apps here — the Projects page renders straight from this list.
export const projectsData = [
    {
        id: 'srt-sidecar',
        name: 'SRT Sidecar',
        tagline: 'Local-first AI subtitle generator for video editors.',
        description:
            'Turns audio into editable, word-timed SRT captions right in your browser using Whisper models inside a Web Worker. No accounts, no uploads, full waveform sync, inline word editing, and IndexedDB autosave.',
        category: 'Creator Tool',
        status: 'Live',
        year: '2026',
        liveUrl: 'https://srtsidecar.vercel.app',
        repoUrl: 'https://github.com/aryanjohnsharma/srt-sidecar',
        screenshot: '/assets/projects/srt-sidecar.png',
        screenshotAlt: 'SRT Sidecar initial viewport showing audio upload dropzone and local Whisper model selector',
        highlights: [
            '4 local Whisper models (Base → Large v3 Turbo)',
            '60fps waveform sync & inline word-level editing',
            '100% browser-side — zero audio uploads',
        ],
        stack: [
            { label: 'React', icon: 'react' },
            { label: 'TypeScript', icon: 'typescript' },
            { label: 'Vite', icon: 'vite' },
            { label: 'Tailwind CSS', icon: 'tailwindcss' },
            { label: 'ONNX / Whisper', icon: 'onnx' },
        ],
    },
    {
        id: 'hushmux',
        name: 'HushMux',
        tagline: 'Hush the noise. Mux it back. 100% in your browser.',
        description:
            'Local-first audio and video background noise removal powered by WebAssembly and WebGPU. Supports DeepFilterNet3, MossFormer2, and FRCRN with synced A/B playback, broadcast LUFS polish, and lossless video remuxing (-c:v copy).',
        category: 'Creator Tool',
        status: 'Live',
        year: '2026',
        liveUrl: 'https://hushmux.vercel.app',
        repoUrl: 'https://github.com/aryanjohnsharma/hushmux',
        screenshot: '/assets/projects/hushmux.png',
        screenshotAlt: 'HushMux initial viewport showing audio/video dropzone, test clip generator, and A/B preview player',
        highlights: [
            'DeepFilterNet3, MossFormer2 & FRCRN models',
            'Dry/wet strength + Podcast / Reels LUFS polish',
            'Lossless MP4 remuxing with FFmpeg WASM',
        ],
        stack: [
            { label: 'React', icon: 'react' },
            { label: 'TypeScript', icon: 'typescript' },
            { label: 'Vite', icon: 'vite' },
            { label: 'ONNX Runtime', icon: 'onnx' },
            { label: 'FFmpeg WASM', icon: 'ffmpeg' },
        ],
    },
];
