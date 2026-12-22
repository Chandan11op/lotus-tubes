import React, { useState } from 'react';
import { INLINE_SVG_FAILSAFE } from '../../utils/mediaFallback.js';

/**
 * Reusable Product Image Component for Lotus Tubes
 * Features:
 * - Full-cover edge-to-edge container fitting with object-fit: cover default
 * - Skeleton shimmer loading state
 * - Multi-stage error handling (primary -> fallback -> inline neutral SVG)
 * - Eager/High-priority mode for above-the-fold hero imagery
 * - Native lazy loading for below-the-fold catalogue cards
 * - Accessible descriptive alt text
 */
export default function ProductImage({
  src,
  alt = 'Lotus Tubes Stainless Steel Sanitary Component',
  fallbackSrc,
  aspectRatio = null,
  objectFit = 'cover',
  objectPosition = 'center',
  className = '',
  imgClassName = '',
  priority = false,
  sizes,
  width,
  height,
  onClick
}) {
  const [loaded, setLoaded] = useState(false);
  const [errorCount, setErrorCount] = useState(0);

  // Normalize image source or provide safe default
  let currentSrc = src;
  if (errorCount === 1) {
    currentSrc = fallbackSrc || INLINE_SVG_FAILSAFE;
  } else if (errorCount >= 2) {
    currentSrc = INLINE_SVG_FAILSAFE;
  }

  const handleError = () => {
    setErrorCount(prev => prev + 1);
  };

  const handleLoad = () => {
    setLoaded(true);
  };

  const containerStyle = aspectRatio ? { aspectRatio } : undefined;

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-slate-100 ${className}`}
      style={containerStyle}
      onClick={onClick}
    >
      {/* Loading Skeleton */}
      {!loaded && errorCount === 0 && (
        <div
          className="absolute inset-0 bg-gradient-to-r from-slate-100 via-slate-200 to-slate-100 animate-pulse z-10"
          aria-hidden="true"
        />
      )}

      {/* Actual Product Image — Fills container completely with casual-copy protection */}
      <img
        src={currentSrc}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'sync' : 'async'}
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
        sizes={sizes}
        onLoad={handleLoad}
        onError={handleError}
        style={{
          objectFit,
          objectPosition,
          WebkitUserDrag: 'none',
          userSelect: 'none'
        }}
        className={`w-full h-full block transition-opacity duration-300 select-none ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />

      {/* Fallback indicator omitted to preserve clean catalog imagery */}
    </div>
  );
}
