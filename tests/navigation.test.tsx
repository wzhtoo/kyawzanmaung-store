// @vitest-environment jsdom
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { sectionPaths } from '@kzm/shared';
import { useSectionNavigation } from '../frontend/src/hooks/useSectionNavigation';

function NavigationFixture({ ready = true }: { ready?: boolean }) {
  useSectionNavigation(ready);
  return (
    <>
      <header className="site-header" />
      <a href={sectionPaths.home}>Home</a>
      <a href={sectionPaths.about}>About</a>
      <a href={sectionPaths.blog}>Blog</a>
      <section id="home" />
      <section id="about" />
      <section id="blog" />
      {ready && <section id="portfolio" />}
    </>
  );
}

const scrollTo = vi.fn();
let headerHeight = 114;
const sectionTop: Record<string, number> = { home: 0, about: 700, blog: 1400, portfolio: 2100 };
beforeEach(() => {
  window.history.replaceState(null, '', '/');
  document.documentElement.style.setProperty('--section-scroll-gap', '16px');
  headerHeight = 114;
  vi.spyOn(window, 'scrollTo').mockImplementation(scrollTo);
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
    return DOMRect.fromRect({
      y: sectionTop[this.id] || 0,
      height: this.classList.contains('site-header') ? headerHeight : 0,
    });
  });
  scrollTo.mockClear();
});
afterEach(() => {
  cleanup();
  window.history.replaceState(null, '', '/');
  document.documentElement.style.removeProperty('--section-scroll-gap');
});

describe('clean section URLs', () => {
  it('turns a bookmarked hash URL into a clean path and keeps query parameters', () => {
    window.history.replaceState(null, '', '/?source=bookmark#about');
    render(<NavigationFixture />);
    expect(window.location.pathname).toBe('/about');
    expect(window.location.search).toBe('?source=bookmark');
    expect(window.location.hash).toBe('');
    expect(scrollTo).toHaveBeenLastCalledWith(0, 570);
  });

  it('uses clean URLs for clicks and supports browser Back and Forward', async () => {
    const user = userEvent.setup();
    render(<NavigationFixture />);
    await user.click(screen.getByRole('link', { name: 'About' }));
    expect(window.location.pathname).toBe('/about');
    await user.click(screen.getByRole('link', { name: 'Blog' }));
    expect(window.location.pathname).toBe('/blog');
    expect(window.location.hash).toBe('');
    window.history.back();
    await waitFor(() => expect(window.location.pathname).toBe('/about'));
    await waitFor(() => expect(scrollTo).toHaveBeenLastCalledWith(0, 570));
    window.history.forward();
    await waitFor(() => expect(window.location.pathname).toBe('/blog'));
    await user.click(screen.getByRole('link', { name: 'Home' }));
    expect(window.location.pathname).toBe('/');
    expect(scrollTo).toHaveBeenLastCalledWith(0, 0);
  });

  it('waits for the collection when a clean URL is loaded directly', () => {
    window.history.replaceState(null, '', '/portfolio');
    const view = render(<NavigationFixture ready={false} />);
    expect(scrollTo).not.toHaveBeenCalled();
    view.rerender(<NavigationFixture ready />);
    expect(scrollTo).toHaveBeenLastCalledWith(0, 1970);
  });

  it('measures the current mobile or tablet header height for each navigation', async () => {
    const user = userEvent.setup();
    headerHeight = 88;
    render(<NavigationFixture />);
    await user.click(screen.getByRole('link', { name: 'About' }));
    expect(scrollTo).toHaveBeenLastCalledWith(0, 596);
    headerHeight = 95;
    await user.click(screen.getByRole('link', { name: 'About' }));
    expect(scrollTo).toHaveBeenLastCalledWith(0, 589);
  });
});
