import { useState } from 'react';
import { Drawer, IconButton } from '@mui/material';
import { sectionPaths, siteConfig } from '@kzm/shared';
import { ArtworkImage } from './ArtworkImage';

export function Header() {
  const [open, setOpen] = useState(false);
  const links = siteConfig.navigation.map((link) => (
    <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
      {link.label}
    </a>
  ));
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href={sectionPaths.home} aria-label="Kyaw Zan Maung home">
          <ArtworkImage reference="logo" eager />
          <span>
            <strong>{siteConfig.name}</strong>
            <small>{siteConfig.workshop}</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links}
        </nav>
        <IconButton
          className="mobile-menu"
          aria-label="Open navigation"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <span className="menu-glyph" aria-hidden="true">
            ☰
          </span>
        </IconButton>
        <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
          <div className="mobile-drawer">
            <IconButton aria-label="Close navigation" onClick={() => setOpen(false)}>
              ×
            </IconButton>
            <nav aria-label="Mobile navigation">{links}</nav>
          </div>
        </Drawer>
      </div>
    </header>
  );
}
