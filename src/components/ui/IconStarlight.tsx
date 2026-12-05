import React from 'react';

interface IconStarlightProps {
  active?: boolean;
  variant?: 'nav' | 'brand' | 'crown';
  seed?: number;
}

interface FlowingParticle {
  top: string;
  left: string;
  size: number;
  dx: number;
  dy: number;
  delay: number;
  duration: number;
  kind: 'pinpoint' | 'flare';
  tint: 'white' | 'lavender' | 'violet';
}

interface ShootingStreak {
  top: string;
  left: string;
  length: number;
  angle: number;
  delay: number;
  duration: number;
}

const FLOW_PARTICLES: Record<'nav' | 'brand' | 'crown', FlowingParticle[]> = {
  nav: [
    { top: '78%', left: '-28%', size: 2.0, dx: 9, dy: -14, delay: 0.0, duration: 2.3, kind: 'pinpoint', tint: 'white' },
    { top: '92%', left: '12%', size: 4.5, dx: 11, dy: -15, delay: 0.55, duration: 2.7, kind: 'flare', tint: 'white' },
    { top: '86%', left: '68%', size: 1.8, dx: 8, dy: -13, delay: 1.15, duration: 2.2, kind: 'pinpoint', tint: 'lavender' },
    { top: '52%', left: '-38%', size: 4.0, dx: 12, dy: -12, delay: 0.85, duration: 2.6, kind: 'flare', tint: 'lavender' },
    { top: '38%', left: '108%', size: 1.7, dx: 7, dy: -12, delay: 0.3, duration: 2.1, kind: 'pinpoint', tint: 'white' },
    { top: '14%', left: '-24%', size: 1.9, dx: 10, dy: -11, delay: 1.5, duration: 2.5, kind: 'pinpoint', tint: 'violet' },
    { top: '66%', left: '96%', size: 4.2, dx: 9, dy: -14, delay: 1.85, duration: 2.8, kind: 'flare', tint: 'white' },
    { top: '98%', left: '42%', size: 1.6, dx: 6, dy: -14, delay: 2.1, duration: 2.4, kind: 'pinpoint', tint: 'lavender' },
    { top: '22%', left: '84%', size: 3.6, dx: 8, dy: -10, delay: 1.35, duration: 2.35, kind: 'flare', tint: 'violet' },
    { top: '74%', left: '-12%', size: 1.5, dx: 10, dy: -12, delay: 0.4, duration: 2.0, kind: 'pinpoint', tint: 'white' },
  ],
  brand: [
    { top: '82%', left: '-10%', size: 2.1, dx: 11, dy: -16, delay: 0.1, duration: 2.8, kind: 'pinpoint', tint: 'white' },
    { top: '90%', left: '26%', size: 5.0, dx: 12, dy: -16, delay: 0.7, duration: 3.1, kind: 'flare', tint: 'white' },
    { top: '84%', left: '78%', size: 1.9, dx: 10, dy: -14, delay: 1.4, duration: 2.6, kind: 'pinpoint', tint: 'lavender' },
    { top: '46%', left: '-16%', size: 4.4, dx: 13, dy: -13, delay: 1.0, duration: 2.9, kind: 'flare', tint: 'lavender' },
    { top: '28%', left: '98%', size: 1.8, dx: 9, dy: -12, delay: 0.45, duration: 2.5, kind: 'pinpoint', tint: 'white' },
    { top: '12%', left: '-8%', size: 1.8, dx: 10, dy: -11, delay: 1.8, duration: 2.7, kind: 'pinpoint', tint: 'violet' },
    { top: '62%', left: '94%', size: 4.5, dx: 10, dy: -15, delay: 2.15, duration: 3.0, kind: 'flare', tint: 'white' },
    { top: '96%', left: '54%', size: 1.6, dx: 8, dy: -15, delay: 1.25, duration: 2.4, kind: 'pinpoint', tint: 'lavender' },
    { top: '18%', left: '72%', size: 3.8, dx: 9, dy: -11, delay: 0.35, duration: 2.65, kind: 'flare', tint: 'violet' },
  ],
  crown: [
    { top: '80%', left: '-26%', size: 1.8, dx: 8, dy: -12, delay: 0.15, duration: 2.3, kind: 'pinpoint', tint: 'white' },
    { top: '90%', left: '34%', size: 4.0, dx: 9, dy: -13, delay: 0.8, duration: 2.6, kind: 'flare', tint: 'white' },
    { top: '76%', left: '94%', size: 1.7, dx: 7, dy: -12, delay: 1.35, duration: 2.2, kind: 'pinpoint', tint: 'lavender' },
    { top: '42%', left: '-30%', size: 3.6, dx: 10, dy: -10, delay: 1.05, duration: 2.5, kind: 'flare', tint: 'lavender' },
    { top: '20%', left: '98%', size: 1.6, dx: 7, dy: -10, delay: 0.45, duration: 2.1, kind: 'pinpoint', tint: 'violet' },
    { top: '58%', left: '104%', size: 3.6, dx: 8, dy: -12, delay: 1.75, duration: 2.7, kind: 'flare', tint: 'white' },
    { top: '94%', left: '6%', size: 1.5, dx: 8, dy: -13, delay: 2.0, duration: 2.4, kind: 'pinpoint', tint: 'white' },
  ],
};

const SHOOTING_STREAKS: Record<'nav' | 'brand' | 'crown', ShootingStreak[]> = {
  nav: [
    { top: '18%', left: '-24%', length: 13, angle: -34, delay: 0.4, duration: 3.4 },
    { top: '74%', left: '22%', length: 11, angle: -38, delay: 2.0, duration: 3.9 },
  ],
  brand: [
    { top: '16%', left: '-6%', length: 16, angle: -32, delay: 0.6, duration: 3.8 },
    { top: '76%', left: '36%', length: 13, angle: -36, delay: 2.3, duration: 4.3 },
  ],
  crown: [
    { top: '22%', left: '-18%', length: 11, angle: -34, delay: 0.9, duration: 3.6 },
  ],
};

const TINT_COLOR: Record<FlowingParticle['tint'], string> = {
  white: '#FFFFFF',
  lavender: '#EDE9FE',
  violet: '#D8B4FE',
};

const TINT_GLOW: Record<FlowingParticle['tint'], string> = {
  white: '0 0 4px rgba(255,255,255,0.95), 0 0 8px rgba(196,181,253,0.9)',
  lavender: '0 0 4px rgba(237,233,254,0.95), 0 0 8px rgba(168,85,247,0.85)',
  violet: '0 0 4px rgba(216,180,254,0.9), 0 0 9px rgba(168,85,247,0.9)',
};

export const IconStarlight: React.FC<IconStarlightProps> = ({
  active = false,
  variant = 'nav',
  seed = 0,
}) => {
  if (!active) return null;

  const particles = FLOW_PARTICLES[variant];
  const streaks = SHOOTING_STREAKS[variant];

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-visible"
    >
      {/* Flowing microscopic stardust particles & razor-thin diffraction flares */}
      {particles.map((p, idx) => {
        const delayStr = `${(p.delay + seed * 0.23).toFixed(2)}s`;
        const cssVars = {
          top: p.top,
          left: p.left,
          animationDelay: delayStr,
          animationDuration: `${p.duration}s`,
          '--sx': `${p.dx}px`,
          '--sy': `${p.dy}px`,
        } as React.CSSProperties;

        if (p.kind === 'pinpoint') {
          return (
            <span
              key={`p-${idx}`}
              style={{
                ...cssVars,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: TINT_COLOR[p.tint],
                boxShadow: TINT_GLOW[p.tint],
              }}
              className="absolute rounded-full veloura-star-flow"
            />
          );
        }

        // Ultra-fine realistic star diffraction flare (bright pinhead + needle-thin spikes)
        return (
          <svg
            key={`f-${idx}`}
            width={p.size}
            height={p.size}
            viewBox="0 0 16 16"
            fill="none"
            style={{
              ...cssVars,
              color: TINT_COLOR[p.tint],
            }}
            className="absolute veloura-star-flow drop-shadow-[0_0_4px_rgba(233,213,255,0.95)]"
          >
            {/* Needle-fine horizontal & vertical diffraction rays */}
            <path
              d="M8 0.5L8.45 7.55L15.5 8L8.45 8.45L8 15.5L7.55 8.45L0.5 8L7.55 7.55L8 0.5Z"
              fill="currentColor"
            />
            {/* Hot luminous stellar core */}
            <circle cx="8" cy="8" r="1.45" fill="#FFFFFF" />
          </svg>
        );
      })}

      {/* Miniature shooting stars gliding diagonally with tapered luminous tails */}
      {streaks.map((s, idx) => {
        const delayStr = `${(s.delay + seed * 0.31).toFixed(2)}s`;
        const streakStyle = {
          top: s.top,
          left: s.left,
          width: `${s.length}px`,
          height: '1.3px',
          animationDelay: delayStr,
          animationDuration: `${s.duration}s`,
          background:
            'linear-gradient(90deg, rgba(168,85,247,0) 0%, rgba(216,180,254,0.55) 55%, rgba(255,255,255,1) 100%)',
          boxShadow: '0 0 4px rgba(233,213,255,0.85)',
          '--sa': `${s.angle}deg`,
        } as React.CSSProperties;

        return (
          <span
            key={`s-${idx}`}
            style={streakStyle}
            className="absolute rounded-full veloura-star-shoot origin-right"
          >
            {/* Bright meteor head */}
            <span className="absolute right-0 top-1/2 -translate-y-1/2 w-[2.2px] h-[2.2px] rounded-full bg-[#FFFFFF] shadow-[0_0_5px_#FFFFFF,0_0_8px_#C4B5FD]" />
          </span>
        );
      })}
    </span>
  );
};
