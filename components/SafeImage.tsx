"use client";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackEmoji?: string;
}

export default function SafeImage({ src, alt, className = "", fallbackEmoji = "👨‍👩‍👧" }: SafeImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(e) => {
        const target = e.target as HTMLImageElement;
        target.style.display = "none";
        const parent = target.parentElement;
        if (parent) {
          parent.innerHTML = `<div class="w-full h-full flex items-center justify-center text-4xl">${fallbackEmoji}</div>`;
        }
      }}
    />
  );
}