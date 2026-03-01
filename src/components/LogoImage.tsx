/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface LogoImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const LogoImage: React.FC<LogoImageProps> = ({ src, alt, className }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div className={cn("relative overflow-hidden bg-zinc-900", className)}>
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 animate-shimmer" />
      )}
      
      {hasError ? (
        <div className="absolute inset-0 flex items-center justify-center bg-zinc-800 text-zinc-500 font-bold text-xl uppercase">
          {alt.charAt(0)}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={cn(
            "w-full h-full object-cover transition-opacity duration-300",
            isLoaded ? "opacity-100" : "opacity-0"
          )}
          referrerPolicy="no-referrer"
        />
      )}
    </div>
  );
};
