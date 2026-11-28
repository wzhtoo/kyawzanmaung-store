import { useEffect } from 'react';
import { sectionForPath, sectionPaths, type SiteSection } from '@kzm/shared';
import { scrollToContent } from '../utils/scrollToContent';

/** Preserve section scrolling while exposing normal, shareable paths without fragments. */
export function useSectionNavigation(ready: boolean) {
  useEffect(() => {
    const scrollToSection = () => {
      const section = sectionForPath(window.location.pathname);
      if (section) scrollToContent(document.getElementById(section));
    };

    const legacySection = window.location.hash.slice(1);
    const hasLegacySection = Object.prototype.hasOwnProperty.call(sectionPaths, legacySection);
    const section = sectionForPath(window.location.pathname);
    const canonicalPath = hasLegacySection
      ? sectionPaths[legacySection as SiteSection]
      : section && sectionPaths[section];
    if (canonicalPath && (hasLegacySection || canonicalPath !== window.location.pathname)) {
      window.history.replaceState(null, '', `${canonicalPath}${window.location.search}`);
    }
    if (hasLegacySection || window.location.pathname !== sectionPaths.home) scrollToSection();

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link =
        event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self'))
        return;
      const destination = new URL(link.href, window.location.href);
      if (
        destination.origin !== window.location.origin ||
        destination.hash ||
        !sectionForPath(destination.pathname)
      )
        return;

      event.preventDefault();
      const nextUrl = `${destination.pathname}${destination.search}`;
      if (nextUrl !== `${window.location.pathname}${window.location.search}`) {
        window.history.pushState(null, '', nextUrl);
      }
      scrollToSection();
    };

    document.addEventListener('click', onClick);
    window.addEventListener('popstate', scrollToSection);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('popstate', scrollToSection);
    };
  }, [ready]);
}
