import React, { useId } from 'react';
import { IconStarlight } from './IconStarlight';

interface VelouraLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  twinkle?: boolean;
}

export const VelouraLogo: React.FC<VelouraLogoProps> = ({
  size = 'md',
  showWordmark = true,
  twinkle = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const iconDim = size === 'sm' ? 32 : size === 'lg' ? 54 : 38;
  const textClass =
    size === 'sm'
      ? 'text-[19px] tracking-[0.22em]'
      : size === 'lg'
        ? 'text-3xl sm:text-4xl tracking-[0.28em]'
        : 'text-xl tracking-[0.24em]';

  return (
    <span className="group inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <span className="relative inline-flex items-center justify-center shrink-0">
        {twinkle && <IconStarlight active variant="brand" seed={0} />}
        {/* Soft radiant amethyst bloom behind the moon-lock mark */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#A855F7]/35 blur-md scale-90 pointer-events-none"
        />
        <svg
          width={iconDim}
          height={iconDim}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="relative z-10 drop-shadow-[0_0_10px_rgba(168,85,247,0.75)]"
        >
          <defs>
            {/* Luminous obsidian-to-silver-lavender crescent body */}
            <linearGradient id={`${uid}-moonBody`} x1="10" y1="8" x2="48" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5F3FF" />
              <stop offset="22%" stopColor="#C4B5FD" />
              <stop offset="56%" stopColor="#6D28D9" />
              <stop offset="88%" stopColor="#1E1036" />
              <stop offset="100%" stopColor="#090610" />
            </linearGradient>

            {/* Bright outer moon highlight facet */}
            <linearGradient id={`${uid}-moonEdge`} x1="12" y1="10" x2="44" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#DDD6FE" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>

            {/* Metallic silver-lavender shackle */}
            <linearGradient id={`${uid}-shackle`} x1="27" y1="18" x2="46" y2="33" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#DDD6FE" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>

            {/* Radiant cut-amethyst crystal padlock body */}
            <linearGradient id={`${uid}-lockGem`} x1="26" y1="27" x2="50" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F3E8FF" />
              <stop offset="28%" stopColor="#C084FC" />
              <stop offset="65%" stopColor="#9333EA" />
              <stop offset="100%" stopColor="#4C1D95" />
            </linearGradient>

            {/* Inner crystal reflection */}
            <linearGradient id={`${uid}-gemShine`} x1="30" y1="28" x2="44" y2="44" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#E9D5FF" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#6D28D9" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Sculpted Crescent Moon */}
          <path
            d="M40.5 7.5C25.5 6.3 12 16.8 10.2 31.8C8.4 46.8 19.2 57.5 34.1 57.5C42.9 57.5 50.6 53 55 46.2C49.5 49.4 42.6 50.4 36 48.5C24.8 45.2 18.7 33.4 22.1 22.3C24.5 14.5 31.9 9 40.5 7.5Z"
            fill={`url(#${uid}-moonBody)`}
            stroke={`url(#${uid}-moonEdge)`}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />

          {/* Subtle faceted light rib along outer crescent arc */}
          <path
            d="M35.5 9.6C23.5 11.2 14.3 20.3 13 32.1C12.2 39.2 14.7 45.4 19.4 49.6C16.1 44.6 15.1 38.4 16.2 31.8C18.1 20.6 26.2 12.6 35.5 9.6Z"
            fill="#FFFFFF"
            fillOpacity="0.28"
          />

          {/* Radiant Amethyst Crystal Padlock cradled inside the crescent */}
          <g transform="rotate(-22 39 36)">
            {/* Lock Shackle */}
            <path
              d="M32 30.8V25.5C32 21.4 35.1 18.2 39 18.2C42.9 18.2 46 21.4 46 25.5V30.8"
              stroke={`url(#${uid}-shackle)`}
              strokeWidth="3.4"
              strokeLinecap="round"
            />

            {/* Collar bar */}
            <rect
              x="28.2"
              y="29.4"
              width="21.6"
              height="3.2"
              rx="1.6"
              fill="#1E1036"
              stroke="#E9D5FF"
              strokeOpacity="0.7"
              strokeWidth="0.9"
            />

            {/* Faceted Octagonal Crystal Body */}
            <path
              d="M29.5 32.2H48.5L51 35.6V45.4L47.2 49.5H30.8L27 45.4V35.6L29.5 32.2Z"
              fill={`url(#${uid}-lockGem)`}
              stroke="#F3E8FF"
              strokeOpacity="0.85"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />

            {/* Crystal top specular bevel */}
            <path
              d="M30.5 33.4H47.5L49.2 36L39 43L28.8 36L30.5 33.4Z"
              fill={`url(#${uid}-gemShine)`}
            />

            {/* Keyhole plate & obsidian keyhole */}
            <circle cx="39" cy="39.2" r="2.7" fill="#08060D" stroke="#DDD6FE" strokeOpacity="0.55" strokeWidth="0.7" />
            <path
              d="M37.4 41L36.7 46.2H41.3L40.6 41H37.4Z"
              fill="#08060D"
            />
          </g>

          {/* Subtle star glint near crescent tip */}
          <path
            d="M47 14L48.1 16.9L51 18L48.1 19.1L47 22L45.9 19.1L43 18L45.9 16.9L47 14Z"
            fill="#F8F5FF"
          />
        </svg>
      </span>

      {showWordmark && (
        <span
          className={`font-display font-semibold bg-gradient-to-r from-[#FFFFFF] via-[#F3E8FF] to-[#C4B5FD] bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(168,85,247,0.55)] ${textClass}`}
        >
          ONLYWE
        </span>
      )}
    </span>
  );
};
