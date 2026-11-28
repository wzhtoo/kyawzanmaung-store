import { useState } from 'react';
import { selectCollection, siteConfig, type Artwork, type CategoryFilterValue } from '@kzm/shared';
import { CategoryFilter } from './CategoryFilter';
import { ArtworkImage } from './ArtworkImage';
import { SectionHeading } from './common';

export function Frames({
  artworks,
  onSelect,
}: {
  artworks: Artwork[];
  onSelect: (artwork: Artwork) => void;
}) {
  const [category, setCategory] = useState<CategoryFilterValue>('all');
  const selection = selectCollection(
    artworks.filter((artwork) => category === 'all' || artwork.category === category),
    siteConfig.collections.frames,
  );
  return (
    <section id="frames" className="frames-section section-space container">
      <SectionHeading title="Frames" subtitle="A different perspective. A new way to see." />
      <div className="frames-layout">
        <div className="frames-grid" aria-live="polite">
          {selection.map((artwork) => (
            <button
              key={artwork.id}
              aria-label={`Explore ${artwork.title}`}
              onClick={() => onSelect(artwork)}
            >
              <ArtworkImage artwork={artwork} variant="frame" />
            </button>
          ))}
        </div>
        <div className="frames-copy">
          <p>
            Small moments, held in a frame.
            <br />
            Explore a world of line, light, and colour.
          </p>
          <CategoryFilter value={category} onChange={setCategory} label="Filter framed works" />
        </div>
      </div>
    </section>
  );
}
