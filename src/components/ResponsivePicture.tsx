import type { CSSProperties } from 'react';
import type { ResponsiveImageAsset } from '../config/site.config';

interface ResponsivePictureProps {
  asset: ResponsiveImageAsset;
  sizes: string;
  alt?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  customObjectPosition?: string;
}

function buildSrcSet(slug: string, widths: readonly number[], ext: 'avif' | 'webp'): string {
  return widths.map((w) => `/assets/${slug}-${w}w.${ext} ${w}w`).join(', ');
}

export function ResponsivePicture({
  asset,
  sizes,
  alt,
  priority = false,
  className = 'block w-full h-full',
  imgClassName = 'w-full h-full object-cover',
  customObjectPosition,
}: ResponsivePictureProps) {
  const avifSrcSet = buildSrcSet(asset.slug, asset.widths, 'avif');
  const webpSrcSet = buildSrcSet(asset.slug, asset.widths, 'webp');
  const largestWidth = asset.widths[asset.widths.length - 1];
  const fallbackSrc = `/assets/${asset.slug}-${largestWidth}w.webp`;

  const focalStyle = (
    customObjectPosition
      ? { objectPosition: customObjectPosition }
      : {
          '--focal-mobile': asset.objectPosition.mobile,
          '--focal-desktop': asset.objectPosition.desktop,
        }
  ) as CSSProperties;

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={fallbackSrc}
        width={asset.width}
        height={asset.height}
        alt={alt ?? asset.title}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        style={focalStyle}
        className={`${customObjectPosition ? '' : 'workshop-focal-img '}${imgClassName}`}
      />
    </picture>
  );
}
