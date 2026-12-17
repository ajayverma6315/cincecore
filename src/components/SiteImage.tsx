import { useEffect, useRef, useState } from 'react';
import { IMAGE_VARIANTS } from '../data/imageVariants';

interface SiteImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  draggable?: boolean;
  eager?: boolean;
  priority?: 'high' | 'low' | 'auto';
  sizes?: string;
  variant?: 'default' | 'avatar';
}

function resolveWebpSrc(src: string): string {
  if (
    src.startsWith('/images/') ||
    src.startsWith('/src/assets/images/')
  ) {
    return src.replace(/\.(png|jpe?g)$/i, '.webp');
  }
  return src;
}

export function SiteImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  draggable = true,
  eager = false,
  priority,
  sizes = '(max-width: 767px) 92vw, (max-width: 1200px) 48vw, 580px',
  variant = 'default',
}: SiteImageProps) {
  const preferredSrc = resolveWebpSrc(src);
  const meta = IMAGE_VARIANTS[preferredSrc];
  const isAvatar = variant === 'avatar' && meta?.xsSrc;

  const initialSrc = isAvatar && meta?.xsSrc ? meta.xsSrc : preferredSrc;
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [activeSrc, setActiveSrc] = useState(initialSrc);
  const [disableSrcSet, setDisableSrcSet] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setActiveSrc(isAvatar && meta?.xsSrc ? meta.xsSrc : resolveWebpSrc(src));
    setDisableSrcSet(false);
    setFailed(false);
  }, [src, isAvatar, meta?.xsSrc]);

  const handleError = () => {
    const failedUrl = imgRef.current?.currentSrc || imgRef.current?.src || activeSrc;

    if (!disableSrcSet && !isAvatar && meta) {
      setDisableSrcSet(true);
      if (meta.smSrc && failedUrl.endsWith(preferredSrc)) {
        if (src !== preferredSrc) {
          setActiveSrc(src);
        } else {
          setActiveSrc(meta.smSrc);
        }
      }
      return;
    }

    if (activeSrc === preferredSrc && src !== preferredSrc) {
      setActiveSrc(src);
      return;
    }

    if (meta?.smSrc && activeSrc !== meta.smSrc) {
      setDisableSrcSet(true);
      setActiveSrc(meta.smSrc);
      return;
    }

    setFailed(true);
  };

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0 && !failed) {
      handleError();
    }
    // Check once after hydration for eager images that failed before JS attached.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const srcSet =
    !disableSrcSet && !isAvatar && meta && activeSrc === preferredSrc
      ? `${meta.smSrc} ${meta.smWidth}w, ${preferredSrc} ${meta.width}w`
      : undefined;

  const fetchPriority = priority ?? (eager ? 'high' : 'low');

  return (
    <span className={`relative block overflow-hidden bg-accent ${className}`}>
      {failed ? (
        <span className="flex h-full w-full items-center justify-center bg-accent/80 px-4 text-center text-[12px] text-muted-foreground">
          {alt}
        </span>
      ) : (
        <img
          ref={imgRef}
          src={activeSrc}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          width={isAvatar ? meta?.xsWidth : meta?.width}
          height={isAvatar ? meta?.xsWidth : meta?.height}
          alt={alt}
          draggable={draggable}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={handleError}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </span>
  );
}
