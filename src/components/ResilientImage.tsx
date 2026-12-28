import React, { useState } from 'react';
import { Box } from 'lucide-react';

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackClassName?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt = '',
  className = '',
  fallbackClassName = '',
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#16181D] via-[#0F1115] to-[#1D1524] text-[#D7E2EA]/60 select-none p-4 ${className} ${fallbackClassName}`}
        role="img"
        aria-label={alt || '3D Visual Asset'}
      >
        <Box className="w-8 h-8 mb-2 opacity-60 stroke-[1.5]" />
        {alt && (
          <span className="text-xs uppercase tracking-widest text-center line-clamp-2 opacity-75">
            {alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
};
