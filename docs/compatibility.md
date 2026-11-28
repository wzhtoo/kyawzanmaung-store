# Mobile and legacy browser compatibility

## Configured target

- iOS Safari **12.5+**; iPhone 7 size **375 × 667** CSS pixels.
- Safari 12.1+, Chrome 64+, Firefox 78+, Edge 79+.
- Internet Explorer is outside the supported target.

MUI 5.18 was selected because [MUI 5's platform guide](https://v5.mui.com/material-ui/getting-started/supported-platforms/) includes iOS Safari 12.5, while newer MUI releases target newer browsers. React 18 is pinned. Vite's [legacy plugin](https://vite.dev/guide/build.html#browser-compatibility) emits separate transpiled bundles and language polyfills. `whatwg-fetch` provides a fetch fallback. The browser does not load `supabase-js`; only the Node backend uses that SDK.

CSS uses Grid supported by the target, grid spacing, margins, fixed minimum touch sizes, normal viewport sizing, and responsive layouts. It avoids flex gap, CSS aspect-ratio, dynamic viewport units, and ResizeObserver dependencies. Fields use 16px input text to avoid iOS auto-zoom. Local font files eliminate remote font requests. Reduced-motion preference and keyboard focus are supported.

## Automated evidence

`npm run check:legacy` parses every emitted legacy JavaScript bundle as ES5 after `npm run build`. UI tests verify category filtering, artwork selection, consent validation, success/error feedback, and preservation of failed enquiry text. Backend tests cover contracts, validation, authorization, origins, and disabled demo writes.

These checks do **not** validate Safari rendering, keyboard behavior on a device, CSS layout, screen-reader output, touch interactions, or network performance. The current session's browser automation host was unavailable, so no browser screenshot/device QA was performed.

## Before production

Test the production build, because the Vite dev server is intended for modern development browsers:

1. Build with the production API URL, then `npm run preview -w frontend`.
2. Open on a real iPhone 7 (or a real-device service), portrait and landscape; also test Safari 12.5+ if that lower limit is required.
3. At widths 320, 375, 414, 768, and 1440, check horizontal overflow, reading order, gallery spacing, footer, and long artwork titles.
4. Open/close the mobile menu and dialogs, scroll within them, use the onscreen keyboard, and verify focus returns to the trigger.
5. Test filters, slider controls, enquiry selection, consent, invalid submissions, repeat submission protection, and server/network failures.
6. Verify form text is retained after a failed request and success is shown only after a real saved response.
7. Test slow networks and cold backend startup using the deployed services. Local images use lazy loading, with eager logo/hero loading; verify image loading and memory use on the actual device.
8. Test admin login, token expiry, an unauthorized account, and artwork editing on desktop and mobile.
