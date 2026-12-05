import React from 'react';
import type { GameMeta } from '../../data/gamesCatalog';

interface GameEmblemProps {
  type: GameMeta['emblemType'];
  className?: string;
}

/**
 * Bespoke sculpted 3D-layered SVG emblems tailored to each of the 12 Veloura games.
 * Obsidian & amethyst gradients with crisp geometric poise.
 */
export const GameEmblem: React.FC<GameEmblemProps> = ({ type, className = 'w-14 h-14' }) => {
  const gradId = `emb-${type}`;
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${gradId}-a`} x1="12" y1="8" x2="68" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C4B5FD" />
          <stop offset="52%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#3B0764" />
        </linearGradient>
        <linearGradient id={`${gradId}-b`} x1="16" y1="16" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2E1B47" />
          <stop offset="100%" stopColor="#0E0818" />
        </linearGradient>
        <radialGradient id={`${gradId}-glow`} cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#A855F7" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#08060D" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="40" cy="40" r="34" fill={`url(#${gradId}-glow)`} />

      {type === 'lock-heart' && (
        <g>
          <path
            d="M28 34V26C28 19.4 33.4 14 40 14C46.6 14 52 19.4 52 26V34"
            stroke={`url(#${gradId}-a)`}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <rect x="20" y="33" width="40" height="31" rx="9" fill={`url(#${gradId}-b)`} stroke={`url(#${gradId}-a)`} strokeWidth="2.2" />
          <path
            d="M40 55C40 55 30 49.3 30 43.4C30 40.3 32.4 38 35.3 38C37.2 38 39 39 40 40.6C41 39 42.8 38 44.7 38C47.6 38 50 40.3 50 43.4C50 49.3 40 55 40 55Z"
            fill={`url(#${gradId}-a)`}
          />
        </g>
      )}

      {type === 'wheel' && (
        <g>
          <circle cx="40" cy="40" r="24" fill={`url(#${gradId}-b)`} stroke={`url(#${gradId}-a)`} strokeWidth="2.5" />
          <circle cx="40" cy="40" r="15" stroke="#C4B5FD" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="3 4" />
          <line x1="40" y1="16" x2="40" y2="64" stroke="#8B5CF6" strokeOpacity="0.45" strokeWidth="1.4" />
          <line x1="16" y1="40" x2="64" y2="40" stroke="#8B5CF6" strokeOpacity="0.45" strokeWidth="1.4" />
          <line x1="23" y1="23" x2="57" y2="57" stroke="#8B5CF6" strokeOpacity="0.35" strokeWidth="1.2" />
          <line x1="57" y1="23" x2="23" y2="57" stroke="#8B5CF6" strokeOpacity="0.35" strokeWidth="1.2" />
          <path d="M40 12L44 21H36L40 12Z" fill="#C4B5FD" />
          <circle cx="40" cy="40" r="5" fill={`url(#${gradId}-a)`} />
        </g>
      )}

      {type === 'flame-mask' && (
        <g>
          <path
            d="M41 13C41 13 57 26.5 57 42.5C57 52.8 49.4 61 40 61C30.6 61 23 52.8 23 42.5C23 34 29 27.5 31 24C31 29.5 34.5 32.5 36.5 32.5C34.5 24 41 13 41 13Z"
            fill={`url(#${gradId}-b)`}
            stroke={`url(#${gradId}-a)`}
            strokeWidth="2.4"
          />
          <path
            d="M40 33C40 33 48 40 48 47C48 51.4 44.4 55 40 55C35.6 55 32 51.4 32 47C32 40 40 33 40 33Z"
            fill={`url(#${gradId}-a)`}
          />
        </g>
      )}

      {type === 'crescent-cards' && (
        <g>
          <rect x="19" y="20" width="28" height="40" rx="5" transform="rotate(-11 19 20)" fill="#160E24" stroke="#8B5CF6" strokeOpacity="0.55" strokeWidth="1.8" />
          <rect x="31" y="18" width="29" height="42" rx="5" transform="rotate(6 31 18)" fill={`url(#${gradId}-b)`} stroke={`url(#${gradId}-a)`} strokeWidth="2.2" />
          <path d="M46 31C41.8 32 39.2 36.2 40.3 40.5C41.1 43.9 44.1 46.2 47.4 46.3C44.5 45 43.2 41.5 44.2 38.3C44.9 35.6 47.1 33.7 49.6 33.2C48.5 32.1 47.3 31.3 46 31Z" fill="#C4B5FD" />
        </g>
      )}

      {type === 'twin-stars' && (
        <g>
          <circle cx="32" cy="42" r="15" fill={`url(#${gradId}-b)`} stroke={`url(#${gradId}-a)`} strokeWidth="2.2" />
          <circle cx="48" cy="38" r="15" fill={`url(#${gradId}-b)`} fillOpacity="0.72" stroke="#C4B5FD" strokeWidth="2" />
          <path d="M40 33L42 38L47 40L42 42L40 47L38 42L33 40L38 38L40 33Z" fill="#F8F5FF" />
        </g>
      )}

      {type === 'dice' && (
        <g>
          <rect x="17" y="26" width="28" height="28" rx="6" transform="rotate(-8 17 26)" fill={`url(#${gradId}-b)`} stroke="#8B5CF6" strokeWidth="2" />
          <rect x="35" y="22" width="29" height="29" rx="6" transform="rotate(9 35 22)" fill={`url(#${gradId}-b)`} stroke={`url(#${gradId}-a)`} strokeWidth="2.3" />
          <circle cx="45" cy="33" r="2.6" fill="#C4B5FD" />
          <circle cx="53" cy="43" r="2.6" fill="#C4B5FD" />
          <circle cx="49" cy="38" r="2.6" fill="#A855F7" />
        </g>
      )}

      {type === 'lips-feather' && (
        <g>
          <path
            d="M17 41C23 32 32 32 40 36C48 32 57 32 63 41C55 51 47 54 40 54C33 54 25 51 17 41Z"
            fill={`url(#${gradId}-b)`}
            stroke={`url(#${gradId}-a)`}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M21 41C29 44 35 44 40 42C45 44 51 44 59 41" stroke="#C4B5FD" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}

      {type === 'scales' && (
        <g>
          <path d="M22 28H58" stroke={`url(#${gradId}-a)`} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M40 20V58" stroke={`url(#${gradId}-a)`} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="25" cy="42" r="9" fill={`url(#${gradId}-b)`} stroke="#C4B5FD" strokeWidth="2" />
          <circle cx="55" cy="42" r="9" fill={`url(#${gradId}-b)`} stroke="#A855F7" strokeWidth="2" />
          <path d="M31 58H49" stroke="#8B5CF6" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}

      {type === 'envelope-key' && (
        <g>
          <rect x="16" y="24" width="48" height="32" rx="6" fill={`url(#${gradId}-b)`} stroke={`url(#${gradId}-a)`} strokeWidth="2.2" />
          <path d="M18 27L40 43L62 27" stroke="#C4B5FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="40" cy="43" r="5.5" fill={`url(#${gradId}-a)`} />
        </g>
      )}

      {type === 'seven-moons' && (
        <g>
          <circle cx="40" cy="40" r="19" fill={`url(#${gradId}-b)`} stroke={`url(#${gradId}-a)`} strokeWidth="2.3" />
          <path d="M43 22C34 24 28 31 28 40C28 49 34 56 43 58C35.5 57.5 30 50 30 40C30 30 35.5 22.5 43 22Z" fill="#C4B5FD" />
          <circle cx="16" cy="40" r="3" fill="#8B5CF6" fillOpacity="0.6" />
          <circle cx="64" cy="40" r="3" fill="#C4B5FD" />
        </g>
      )}

      {type === 'compass' && (
        <g>
          <circle cx="40" cy="40" r="23" fill={`url(#${gradId}-b)`} stroke={`url(#${gradId}-a)`} strokeWidth="2.2" />
          <polygon points="40,19 46,40 40,61 34,40" fill={`url(#${gradId}-a)`} />
          <circle cx="40" cy="40" r="3.5" fill="#08060D" />
        </g>
      )}

      {type === 'constellation' && (
        <g>
          <path d="M22 50L34 30L49 44L60 24" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="22" cy="50" r="4" fill="#C4B5FD" />
          <circle cx="34" cy="30" r="5" fill="#A855F7" />
          <circle cx="49" cy="44" r="4.5" fill="#8B5CF6" />
          <circle cx="60" cy="24" r="5.5" fill="#F8F5FF" />
        </g>
      )}
    </svg>
  );
};
