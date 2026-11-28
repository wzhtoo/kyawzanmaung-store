import { useState } from 'react';
import { getImageAsset, type Artwork, type ImageAssetKey } from '@kzm/shared';

export function ArtworkImage({
  artwork,
  reference,
  className = '',
  eager = false,
  variant = 'thumbnail',
}: {
  artwork?: Artwork;
  reference?: ImageAssetKey;
  className?: string;
  eager?: boolean;
  variant?: 'thumbnail' | 'frame' | 'blog' | 'full';
}) {
  const [failedUrl, setFailedUrl] = useState('');
  const asset = getImageAsset(reference || artwork?.reference);
  const thumbnail =
    variant === 'frame' ? asset?.frameThumbnail || asset?.thumbnail : asset?.thumbnail;
  const source = variant === 'full' || variant === 'blog' ? asset : thumbnail || asset;
  const imageUrl = artwork?.imageUrl || source?.src;
  const label =
    artwork?.title ||
    (reference === 'hero'
      ? 'Kyaw Zan Maung'
      : reference === 'logo'
        ? 'Aar Art Workshop eagle'
        : 'Portrait study');
  if (imageUrl && imageUrl !== failedUrl)
    return (
      <img
        className={`art-image ${className}`}
        src={imageUrl}
        alt={label}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        width={artwork?.imageUrl ? undefined : source?.width}
        height={artwork?.imageUrl ? undefined : source?.height}
        style={
          variant === 'blog' && asset?.blogPosition
            ? { objectPosition: asset.blogPosition }
            : undefined
        }
        onError={() => setFailedUrl(imageUrl)}
      />
    );
  return (
    <div
      className={`art-placeholder ${className}`}
      role="img"
      aria-label={`${label} — image unavailable`}
    >
      <span>◇</span>
      <small>{label}</small>
    </div>
  );
}
