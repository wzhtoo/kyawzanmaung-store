import {
  sectionPaths,
  selectCollection,
  siteConfig,
  type Artwork,
  type BlogPost,
} from '@kzm/shared';
import { ArtworkImage } from './ArtworkImage';

export type InformationPage = 'Privacy policy' | 'Terms of use' | 'FAQ';

export function Footer({
  artworks,
  posts,
  onSelect,
  onInfo,
}: {
  artworks: Artwork[];
  posts: BlogPost[];
  onSelect: (artwork: Artwork) => void;
  onInfo: (page: InformationPage) => void;
}) {
  return (
    <footer className="site-footer container">
      <div className="footer-rule" aria-hidden="true">
        ◇<span>◇</span>
        <span>◇</span>
        <span>◇</span>
      </div>
      <div className="footer-columns">
        <div>
          <h3>About</h3>
          <p>
            Line, shape, form, dark, light and colour. A place for art and the freedom to explore.
          </p>
          <p>
            {siteConfig.name}
            <br />
            {siteConfig.workshop}
          </p>
        </div>
        <div>
          <h3>Recent works</h3>
          <div className="recent-works">
            {selectCollection(artworks, siteConfig.collections.recentWorks).map((artwork) => (
              <button
                key={artwork.id}
                onClick={() => onSelect(artwork)}
                aria-label={`Open ${artwork.title}`}
              >
                <ArtworkImage artwork={artwork} />
              </button>
            ))}
          </div>
        </div>
        <div>
          <h3>Explore</h3>
          <div className="tag-cloud">
            {[
              'Painting',
              'Portrait',
              'Drawing',
              'Illustration',
              'Acrylic',
              'Encaustic',
              'Oil',
              'Nature',
              'People',
              'Colour',
              'Workshop',
            ].map((tag) => (
              <a href={sectionPaths.portfolio} key={tag}>
                {tag}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3>From the studio</h3>
          {posts.slice(0, 3).map((post) => (
            <a className="recent-post" key={post.id} href={sectionPaths.blog}>
              <span>{post.title}</span>
              <small>Notes from the workshop</small>
            </a>
          ))}
        </div>
      </div>
      <nav className="footer-links" aria-label="Footer navigation">
        <a href={sectionPaths.contact}>Contact</a>
        {(['Privacy policy', 'Terms of use', 'FAQ'] as const).map((page) => (
          <button key={page} onClick={() => onInfo(page)}>
            {page}
          </button>
        ))}
      </nav>
      <p className="footer-signature">
        AAR <span>ART WORKSHOP</span>
      </p>
      <p className="copyright">
        {new Date().getFullYear()} <span>{siteConfig.domain}</span>. All rights reserved.
      </p>
    </footer>
  );
}
