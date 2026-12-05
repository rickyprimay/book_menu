'use client';

import React, { useState } from 'react';
import { Coffee } from 'lucide-react';

interface MenuPhotoProps {
  src?: string;
  alt: string;
  className?: string;
}

export const MenuPhoto: React.FC<MenuPhotoProps> = ({ src, alt, className = '' }) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div className={`menu-photo-fallback ${className}`} aria-label={alt}>
        <Coffee size={18} strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <div className={`menu-photo-frame ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setHasError(true)}
      />
    </div>
  );
};
