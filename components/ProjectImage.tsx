"use client";

import { useState } from "react";

interface ProjectImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  loading?: "eager" | "lazy";
  fallbackSrc?: string;
}

/**
 * Client image leaf for project previews with an automatic local fallback
 * if the primary screenshot fails to load.
 */
export function ProjectImage({
  src,
  alt,
  width,
  height,
  className,
  loading = "lazy",
  fallbackSrc = "/images/projects/preview-fallback.svg",
}: ProjectImageProps) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imgSrc}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      className={className}
      onError={() => {
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        }
      }}
    />
  );
}
