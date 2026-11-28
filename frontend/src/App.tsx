import { useState } from 'react';
import { Button } from '@mui/material';
import { sectionPaths, siteConfig, type Artwork } from '@kzm/shared';
import { useCatalog } from './hooks/useCatalog';
import { useSectionNavigation } from './hooks/useSectionNavigation';
import { scrollToContent } from './utils/scrollToContent';
import { Header } from './components/Header';
import { ArtworkImage } from './components/ArtworkImage';
import { Blog } from './components/Blog';
import { Gallery } from './components/Gallery';
import { Frames } from './components/Frames';
import { ContactForm, Newsletter } from './components/Forms';
import { Footer, type InformationPage } from './components/Footer';
import { ErrorState, LoadingState, Modal, SectionHeading } from './components/common';

export default function App() {
  const { catalog, error, loading, reload } = useCatalog();
  const [selected, setSelected] = useState<Artwork | null>(null);
  const [enquiry, setEnquiry] = useState<Artwork | null>(null);
  const [info, setInfo] = useState<InformationPage | null>(null);

  useSectionNavigation(!loading);

  return (
    <>
      <button
        type="button"
        className="skip-link"
        onClick={() => {
          const main = document.getElementById('main');
          scrollToContent(main);
          main?.focus({ preventScroll: true });
        }}
      >
        Skip to content
      </button>
      <Header />
      <main id="main" tabIndex={-1}>
        <section id="home" className="hero">
          <div className="hero-portrait">
            <ArtworkImage reference="hero" eager />
          </div>
          <div className="hero-shade" />
          <div className="container hero-content">
            <p className="eyebrow">Artist · Painter · Storyteller</p>
            <h1>{siteConfig.tagline}</h1>
            <p className="hero-description">{siteConfig.introduction}</p>
            <Button href={sectionPaths.portfolio} variant="outlined" className="portfolio-link">
              My portfolio
            </Button>
            <div className="hero-footnote">
              <span>Art without limits.</span>
              <span>Aar Art Workshop</span>
            </div>
          </div>
        </section>
        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={() => void reload()} />
        ) : (
          catalog && (
            <>
              <Gallery artworks={catalog.artworks} onSelect={setSelected} />
              <Blog posts={catalog.posts} artworks={catalog.artworks} onSelect={setSelected} />
              <Frames artworks={catalog.artworks} onSelect={setSelected} />
            </>
          )
        )}
        <section id="about" className="about-section section-space container">
          <SectionHeading
            title="About us"
            subtitle="Art is a way of seeing. The workshop is a place to explore."
          />
          <div className="about-layout">
            <ArtworkImage reference="about" />
            <div className="about-copy">
              <h3>A little intro</h3>
              <p>
                Welcome to {siteConfig.workshop}. Explore paintings, drawings, and illustrations
                through the eyes of {siteConfig.name}.
              </p>
              <h3>My exhibitions</h3>
              <p>
                For exhibition information, collaborations, and artwork enquiries, get in touch with
                the workshop.
              </p>
              <a className="text-link" href={sectionPaths.contact}>
                Contact the workshop
              </a>
              <h3>Newsletter</h3>
              <p>
                Occasional notes from the studio. New work, ideas, and inspiration, delivered to
                your inbox.
              </p>
            </div>
          </div>
          <Newsletter />
        </section>
        <section id="contact" className="contact-section section-space container">
          <SectionHeading
            title="Let’s talk art"
            subtitle="A question, an idea, or a work that speaks to you."
          />
          <div className="contact-form-wrap">
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer
        artworks={catalog?.artworks ?? []}
        posts={catalog?.posts ?? []}
        onSelect={setSelected}
        onInfo={setInfo}
      />
      <Modal
        title={selected?.title ?? 'Artwork'}
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
      >
        {selected && (
          <div className="artwork-detail">
            <ArtworkImage artwork={selected} variant="full" />
            <div>
              <p className="eyebrow">{selected.medium}</p>
              <p>{selected.description}</p>
              <Button
                variant="contained"
                onClick={() => {
                  setEnquiry(selected);
                  setSelected(null);
                }}
              >
                Enquire about this work
              </Button>
            </div>
          </div>
        )}
      </Modal>
      <Modal
        title={enquiry ? `Enquire: ${enquiry.title}` : 'Artwork enquiry'}
        open={Boolean(enquiry)}
        onClose={() => setEnquiry(null)}
      >
        <ContactForm artworkId={enquiry?.id} />
      </Modal>
      <Modal title={info ?? 'Information'} open={Boolean(info)} onClose={() => setInfo(null)}>
        {info === 'Privacy policy' ? (
          <div className="policy-copy">
            <p>
              The workshop collects the information you submit in enquiry and newsletter forms to
              respond to messages and maintain its mailing list.
            </p>
            <p>
              Please use the contact form for questions about your submitted information or to
              request removal from the mailing list. Account credentials are used only for workshop
              administration.
            </p>
          </div>
        ) : info === 'Terms of use' ? (
          <div className="policy-copy">
            <p>
              Artwork and images belong to their respective rights holders. Please contact the
              workshop before reproducing or using an image.
            </p>
            <p>
              Submitting an enquiry does not reserve or purchase an artwork. Availability and any
              arrangements will be confirmed by the workshop.
            </p>
          </div>
        ) : (
          <div className="policy-copy">
            <h3>How can I enquire about a painting?</h3>
            <p>Open a work in the portfolio and choose “Enquire about this work”.</p>
            <h3>Can I arrange an exhibition or collaboration?</h3>
            <p>Use the contact form to share your idea with the workshop.</p>
            <h3>How often is the newsletter sent?</h3>
            <p>It is an occasional mailing for workshop news and new work.</p>
          </div>
        )}
      </Modal>
    </>
  );
}
