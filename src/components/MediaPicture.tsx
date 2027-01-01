interface MediaPictureProps {
  slug: string;
  widths: readonly number[];
  width: number;
  height: number;
  sizes: string;
  alt: string;
  objectPosition?: string;
  className?: string;
  imgClassName?: string;
}

function buildSrcSet(
  slug: string,
  widths: readonly number[],
  ext: 'avif' | 'webp',
): string {
  return widths.map((w) => `/assets/${slug}-${w}w.${ext} ${w}w`).join(', ');
}

export function MediaPicture({
  slug,
  widths,
  width,
  height,
  sizes,
  alt,
  objectPosition = '50% 50%',
  className = 'block w-full h-full',
  imgClassName = 'w-full h-full object-cover',
}: MediaPictureProps) {
  const avifSrcSet = buildSrcSet(slug, widths, 'avif');
  const webpSrcSet = buildSrcSet(slug, widths, 'webp');
  const largest = widths[widths.length - 1];

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={`/assets/${slug}-${largest}w.webp`}
        width={width}
        height={height}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ objectPosition }}
        className={imgClassName}
      />
    </picture>
  );
}
