import {useState} from 'react';
import {ImageOff} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({src, alt, className = '', fallbackTitle}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#ECE9E0] via-[#E2DDD0] to-[#D4CCBA] text-[#4E5A63] p-6 text-center ${className}`}
      >
        <ImageOff className="w-6 h-6 mb-2 text-[#B08D57]" aria-hidden="true" />
        <span className="font-serif text-base text-[#111C24] font-medium">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
