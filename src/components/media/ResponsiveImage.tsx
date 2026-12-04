import { useState } from 'react';
import { Utensils } from 'lucide-react';
import { getResponsiveSources, MEDIA_ASSETS } from '../../lib/mediaAssets';

interface ResponsiveImageProps {
  mediaId: string;
  altOverride?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  aspectClassName?: string;
}

export function ResponsiveImage({
  mediaId,
  altOverride,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 1200px',
  priority = false,
  className = 'w-full h-full object-cover',
  aspectClassName = 'aspect-[4/3]',
}: ResponsiveImageProps) {
  const [failed, setFailed] = useState(false);
  const asset = MEDIA_ASSETS[mediaId];

  if (!asset || failed) {
    return (
      <div
        className={`relative overflow-hidden bg-[#ebe5da] flex flex-col items-center justify-center p-6 text-center ${aspectClassName}`}
        role="img"
        aria-label={altOverride ?? asset?.alt ?? 'Editorial culinary plate'}
      >
        <Utensils className="w-6 h-6 text-[#6e6a63] mb-2" aria-hidden="true" />
        <p className="font-editorial italic text-base text-[#4a4741] max-w-xs">
          {asset?.caption ?? 'Meridian Table Archival Plate'}
        </p>
      </div>
    );
  }

  const sources = getResponsiveSources(asset);

  return (
    <div className={`relative overflow-hidden bg-[#ebe5da] ${aspectClassName}`}>
      <picture>
        <source type="image/avif" srcSet={sources.avifSrcSet} sizes={sizes} />
        <source type="image/webp" srcSet={sources.webpSrcSet} sizes={sizes} />
        <img
          src={sources.fallbackSrc}
          alt={altOverride ?? asset.alt}
          width={asset.width}
          height={asset.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={className}
        />
      </picture>
    </div>
  );
}
