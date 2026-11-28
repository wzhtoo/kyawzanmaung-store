import { useState } from 'react';
import { imageAssets, type Artwork, type CategoryFilterValue } from '@kzm/shared';
import { CategoryFilter } from './CategoryFilter';
import { ArtworkImage } from './ArtworkImage';
import { SectionHeading } from './common';

export function Gallery({
  artworks,
  onSelect,
}: {
  artworks: Artwork[];
  onSelect: (artwork: Artwork) => void;
}) {
  const [category, setCategory] = useState<CategoryFilterValue>('all');
  const selected = artworks.filter(
    (artwork) => artwork.featured && (category === 'all' || artwork.category === category),
  );
  return (
    <section id="portfolio" className="portfolio-section">
      <div className="container">
        <SectionHeading
          title="Portfolio"
          subtitle="A collection of observations, expressions, and possibilities."
        />
        <CategoryFilter value={category} onChange={setCategory} />
      </div>
      <div
        className="gallery-surface"
        style={{ backgroundImage: `url("${imageAssets.galleryBackground.src}")` }}
      >
        <div className="container">
          <div
            className={`artwork-grid${category === 'all' ? '' : ' is-filtered'}`}
            aria-live="polite"
          >
            {selected.map((artwork, index) => (
              <button
                key={artwork.id}
                className={`artwork-tile${category === 'all' && (index === 1 || index === 3) ? ' tile-tall' : ''}`}
                onClick={() => onSelect(artwork)}
                aria-label={`View ${artwork.title}`}
              >
                <ArtworkImage artwork={artwork} />
                <span className="artwork-caption">
                  <strong>{artwork.title}</strong>
                  <small>{artwork.medium}</small>
                </span>
              </button>
            ))}
          </div>
          {selected.length === 0 && (
            <p className="empty-state">New works in this collection are coming soon.</p>
          )}
        </div>
      </div>
    </section>
  );
}
