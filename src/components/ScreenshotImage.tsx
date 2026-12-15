import React, { useState } from 'react';
import { Smartphone } from 'lucide-react';

interface ScreenshotImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ScreenshotImage: React.FC<ScreenshotImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover object-top',
  fallbackTitle = 'Android Capture',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full min-h-[260px] bg-[#101813] text-[#D7E2DB] flex flex-col items-center justify-center p-6 text-center">
        <Smartphone className="w-7 h-7 text-[#4ADE80] mb-3" />
        <p className="text-sm font-semibold">{fallbackTitle}</p>
        <p className="text-xs text-[#8B9D91] mt-1">Captured Android screen preview</p>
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
    />
  );
};
