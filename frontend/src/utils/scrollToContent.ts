/** Measure the fixed header so section links also align in older Safari. */
export function scrollToContent(element: HTMLElement | null): void {
  if (!element) return;
  const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height || 0;
  const spacing =
    Number.parseFloat(
      window.getComputedStyle(document.documentElement).getPropertyValue('--section-scroll-gap'),
    ) || 0;
  const top = element.getBoundingClientRect().top + window.pageYOffset - headerHeight - spacing;
  window.scrollTo(0, Math.max(0, top));
}
