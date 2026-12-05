import React, { useEffect, useState } from 'react';
import { GameEmblem } from './GameEmblem';
import type { GameMeta } from '../../data/gamesCatalog';

interface VelouraImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackEmblem?: GameMeta['emblemType'];
}

export const VelouraImage: React.FC<VelouraImageProps> = ({
  src,
  alt,
  className = '',
  fallbackEmblem = 'lock-heart',
}) => {
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
  }, [src]);

  if (!src || errored) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#1C122B] via-[#120B20] to-[#08060D] ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(139, 92, 246, 0.28), rgba(8, 6, 13, 0) 68%)',
          }}
        />
        <GameEmblem type={fallbackEmblem} className="w-20 h-20 relative z-10" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
      loading="lazy"
    />
  );
};
