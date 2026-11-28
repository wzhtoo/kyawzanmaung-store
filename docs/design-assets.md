# Supplied design assets

The user's three ZIP archives and `Desktop - 1.png` were inspected against the Figma design. Original files are copied unchanged to `frontend/public/images/`; the supplied archives and desktop reference remain untouched. No generated substitute artwork is used.

## Image sources and display

- `shared/src/assets.ts` is the source of truth for local paths, intrinsic dimensions, thumbnail variants, and legacy reference aliases. Existing catalog records keep working through their `reference` values. An explicit HTTPS `artwork.imageUrl` still takes priority.
- Header, favicon, and Apple touch icon use the supplied white eagle branding. The hero uses the supplied artist portrait, mirrored through CSS to match the reference composition.
- Portfolio tiles use the six individually exported Figma crops. Artwork dialogs use the corresponding full original, displayed with `object-fit: contain` so the work remains visible in full.
- Blog artwork uses original photographs/paintings, with controls and inset borders rendered by the existing UI. The exported `Blogimage*.png` files contain baked-in controls and are therefore used only for visual comparison.
- Frames and Recent works follow the reference's selected image order through `siteConfig.collections`. Frames use dedicated crops where the same artwork has a different composition in the design. Their controls still open real catalog artwork. Unmatched custom catalogs fall back to available artworks.
- The About portrait uses the separately exported Figma crop. The gallery background uses the original multicolour pattern.
- The previous full-page preview image, CSS slice coordinates, and substitute favicon have been removed.

## Updating images

For a new local asset, add the file under `frontend/public/images` and its path and dimensions to `shared/src/assets.ts`. For existing works managed in Supabase, use the admin editor's HTTPS Image URL field to override the bundled image. To add the new Frames/footer catalog records to a previously seeded database, rerun `npm run seed -w backend`; it inserts missing IDs without changing existing records.

Gallery captions and blog prose are descriptive sample content, not verified artwork titles, materials, or biography. The supplied social icons still need real profile URLs before becoming links.

## File provenance

Identical artwork used in more than one section points to the same original file. Source archives are not copied into the application.

| Served file | Supplied archive | Entry |
| --- | --- | --- |
| `/images/brand/logo-white.png` | `images-20261128T152930Z-1-001.zip` | `images/Logo/KZM LOGO(white).png` |
| `/images/brand/site-icon.png` | `images-20261128T152930Z-1-001.zip` | `images/Logo/KZM site icon.png` |
| `/images/brand/artist-portrait.jpg` | `images-20261128T152930Z-1-001.zip` | `images/Photo/Self/79.jpg` |
| `/images/brand/about-portrait.png` | `KyawZanMaung.com.zip` | `Rectangle 17.png` |
| `/images/brand/gallery-pattern.jpg` | `images-20261128T152930Z-1-001.zip` | `images/Photo/BackGround/24.jpg` |
| `/images/artworks/fire.jpg` | `images-20261128T152930Z-1-001.zip` | `images/Photo/StillLife/18.jpg` |
| `/images/thumbnails/fire.png` | `KyawZanMaung.com.zip` | `Rectangle 4.png` |
| `/images/artworks/performer.jpg` | `images-20261128T152930Z-1-001.zip` | `images/Photo/People/14.jpg` |
| `/images/thumbnails/performer.png` | `KyawZanMaung.com.zip` | `Rectangle 5.png` |
| `/images/artworks/portrait-in-line.jpg` | `images-20261128T152930Z-1-001.zip` | `images/Photo/Nature/71.jpg` |
| `/images/thumbnails/portrait-in-line.png` | `KyawZanMaung.com.zip` | `Rectangle 4-1.png` |
| `/images/artworks/moment-of-wonder.jpg` | `images-20261128T152930Z-1-001.zip` | `images/Photo/Street/26.jpg` |
| `/images/thumbnails/moment-of-wonder.png` | `KyawZanMaung.com.zip` | `Rectangle 6-2.png` |
| `/images/artworks/charcoal-portrait.jpg` | `images-20261128T152930Z-1-001.zip` | `images/Photo/People/6.jpg` |
| `/images/thumbnails/charcoal-portrait.png` | `KyawZanMaung.com.zip` | `Rectangle 6.png` |
| `/images/artworks/colour-and-form.jpg` | `images-20261128T152930Z-1-001.zip` | `images/Photo/StillLife/1.jpg` |
| `/images/thumbnails/colour-and-form.png` | `KyawZanMaung.com.zip` | `Rectangle 6-1.png` |
| `/images/artworks/acrylic-study.jpg` | `images-20261128T152930Z-1-001.zip` | `images/Photo/Nature/5.jpg` |
| `/images/artworks/natural-rhythms.jpg` | `images-20261128T152930Z-1-001.zip` | `images/Photo/Nature/8.jpg` |
| `/images/artworks/quiet-journey.jpg` | `images-20261128T152930Z-1-001.zip` | `images/Photo/StillLife/4.jpg` |
| `/images/artworks/eagle-study.jpg` | `images-20261128T152930Z-1-001.zip` | `images/Photo/Street/31.jpg` |
| `/images/thumbnails/eagle-study.png` | `KyawZanMaung.com.zip` | `Rectangle 13.png` |
| `/images/artworks/portrait-in-turquoise.jpg` | `images-20261128T152930Z-1-001.zip` | `images/Photo/People/72.jpg` |
| `/images/thumbnails/portrait-in-turquoise.png` | `KyawZanMaung.com.zip` | `Rectangle 14.png` |
| `/images/artworks/portrait-in-a-hat.jpg` | `images-20261128T152930Z-1-001.zip` | `images/Photo/People/15.jpg` |
| `/images/thumbnails/portrait-in-a-hat.png` | `KyawZanMaung.com.zip` | `Rectangle 16.png` |
| `/images/artworks/illustrated-portrait.jpg` | `images-20261128T152930Z-1-001.zip` | `images/Photo/People/45.jpg` |
| `/images/thumbnails/illustrated-portrait.png` | `KyawZanMaung.com.zip` | `Rectangle 17-1.png` |
| `/images/artworks/sunlit-self-portrait.jpg` | `images-20261128T152930Z-1-001.zip` | `images/Photo/Self/17.jpg` |
| `/images/thumbnails/sunlit-self-portrait.png` | `KyawZanMaung.com.zip` | `Rectangle 18.png` |
| `/images/artworks/in-the-studio.jpg` | `images-20261128T152930Z-1-001.zip` | `images/Photo/Self/80.jpg` |
| `/images/thumbnails/in-the-studio.png` | `KyawZanMaung.com.zip` | `Rectangle 20.png` |
| `/images/artworks/portrait-in-profile.jpg` | `images-20261128T152930Z-1-001.zip` | `images/Photo/Self/76.jpg` |
| `/images/thumbnails/portrait-in-profile.png` | `KyawZanMaung.com.zip` | `Rectangle 21.png` |
| `/images/artworks/portrait-in-soft-light.jpg` | `images-20261128T152930Z-1-001.zip` | `images/Photo/Self/78.jpg` |
| `/images/thumbnails/portrait-in-soft-light.png` | `KyawZanMaung.com.zip` | `Rectangle 22.png` |
| `/images/artworks/painted-portrait.jpg` | `images-20261128T152930Z-1-001.zip` | `images/Photo/People/3.jpg` |
| `/images/thumbnails/painted-portrait.png` | `KyawZanMaung.com.zip` | `Rectangle 23.png` |
| `/images/thumbnails/artist-portrait.png` | `KyawZanMaung.com.zip` | `Rectangle 19.png` |
| `/images/thumbnails/frame-charcoal.png` | `KyawZanMaung.com.zip` | `Rectangle 15.png` |
