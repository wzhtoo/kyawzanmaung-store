import { useState } from 'react';
import { Button, IconButton } from '@mui/material';
import type { Artwork, BlogPost } from '@kzm/shared';
import { ArtworkImage } from './ArtworkImage';
import { SectionHeading } from './common';

function BlogRow({
  post,
  artworks,
  onSelect,
  index,
}: {
  post: BlogPost;
  artworks: Artwork[];
  onSelect: (artwork: Artwork) => void;
  index: number;
}) {
  const [slide, setSlide] = useState(0);
  const collection = post.artworkIds
    .map((id) => artworks.find((artwork) => artwork.id === id))
    .filter((artwork): artwork is Artwork => Boolean(artwork));
  const artwork = collection[slide % collection.length];
  if (!artwork) return null;
  const move = (direction: number) =>
    setSlide((value) => (value + direction + collection.length) % collection.length);
  return (
    <article className={`blog-row${index % 2 ? ' is-reversed' : ''}`}>
      <div className="blog-image">
        <ArtworkImage artwork={artwork} variant="blog" />
        <span className="image-inset" aria-hidden="true" />
        {collection.length > 1 && (
          <div className="slide-controls">
            <IconButton aria-label={`Previous ${post.title} artwork`} onClick={() => move(-1)}>
              ‹
            </IconButton>
            <IconButton aria-label={`Next ${post.title} artwork`} onClick={() => move(1)}>
              ›
            </IconButton>
          </div>
        )}
        <span className="slide-counter" aria-live="polite">
          {(slide % collection.length) + 1} / {collection.length}
        </span>
      </div>
      <div className="blog-copy">
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <Button variant="contained" onClick={() => onSelect(artwork)}>
          View gallery
        </Button>
      </div>
    </article>
  );
}

export function Blog({
  posts,
  artworks,
  onSelect,
}: {
  posts: BlogPost[];
  artworks: Artwork[];
  onSelect: (artwork: Artwork) => void;
}) {
  return (
    <section id="blog" className="blog-section section-space container">
      <SectionHeading title="Blog" subtitle="Materials, moments, and stories from the workshop." />
      <div className="blog-list">
        {posts.map((post, index) => (
          <BlogRow
            key={post.id}
            post={post}
            index={index}
            artworks={artworks}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}
