# Kyaw Zan Maung · Aar Art Workshop

React + TypeScript + MUI artist portfolio based on the supplied [Figma prototype](https://www.figma.com/proto/QHswQULZciRm6u0fMITo2J/KyawZanMaung.com?node-id=27-234). The reference is a portfolio, rather than an ecommerce checkout.

## စတင်အသုံးပြုရန် / Local development

Node.js 24 LTS and npm are recommended. Run all commands from this repository root.

```powershell
npm.cmd ci
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env.local
npm.cmd run dev
```

Open **http://localhost:5173**. API: **http://localhost:4100/health**. Admin: **http://localhost:5173/admin**. PowerShell uses `npm.cmd` when execution policy blocks `npm.ps1`; no policy changes are needed. On macOS/Linux use `npm` and `cp`.

The default backend runs a **read-only demo catalog**. Newsletter and contact requests return a clear unavailable response until Supabase is connected. They never pretend to save data. Admin sign-in requires a real Supabase project and an assigned editor/admin profile.

## ပါဝင်သောလုပ်ဆောင်ချက်များ

- Responsive Figma sections: hero, portfolio, blog, frames, about, newsletter, footer.
- Clean section URLs (`/about`, `/blog`, `/portfolio`, `/frames`, `/contact`) support direct visits, refresh, and browser Back/Forward. Older hash links are converted automatically.
- Category filters, artwork dialogs, blog image controls, and artwork-specific enquiries.
- Validated newsletter/contact submissions, consent, honeypot, and request limits.
- Admin sign-in, server-verified permissions, artwork creation/editing, dashboard counts.
- Shared API schemas, permission map, site configuration, reusable UI, and duplicate audit.
- Vercel frontend and Render backend configuration; Supabase SQL migration and insert-only seed.

## Folder responsibilities

```text
frontend/    React, MUI, accessible UI, form state, API client
backend/     Express API, auth verification, repository, runtime config
shared/      Zod contracts, permissions, product config, sample catalog
supabase/    Database migration (all tables protected by RLS)
tests/       API integration and UI behavior tests
docs/        Deployment, compatibility, architecture, and asset notes
document/    Project history and maintenance workflow
```

Run `npm.cmd run check` for types, integration/UI tests, duplicate audit, production builds, and ES5 legacy-bundle verification. CI runs the same command.

## Supabase နှင့် Deployment

Follow [deployment instructions](docs/deployment.md) to apply the migration, configure environment variables, seed the catalog, create an admin account, and deploy to Vercel/Render. Service/secret keys belong **only** on the backend.

The repository includes deployment configuration; it is **not a live deployment**. Live setup requires your Supabase project and Vercel/Render account connections. No credentials are included.

## Figma assets and browser support

The supplied ZIP archives now provide the original logo, hero portrait, gallery artwork, blog images, Frames collection, About portrait, footer thumbnails, and gallery background. The site serves these local files directly. Gallery tiles use the designer's cropped exports; artwork dialogs show full originals. Paths and intrinsic dimensions live in `shared/src/assets.ts`. Artwork captions and blog descriptions remain descriptive sample content. See [asset notes](docs/design-assets.md).

Target: **iOS Safari 12.5+**, including iPhone 7 viewport sizes, Safari 12.1+, Chrome 64+, Firefox 78+, and Edge 79+. Legacy bundles/polyfills and CSS fallbacks are configured. Real iPhone 7 and old-browser QA has **not** been performed; see the [compatibility checklist](docs/compatibility.md).

## Multiple Git accounts

The remote uses your account-specific alias:

```text
git@github.com-wzhtoo:wzhtoo/kyawzanmaung-store.git
```

Port 22 was unavailable in this environment. The local repository uses `core.sshCommand = ssh -p 443 -o Hostname=ssh.github.com`; the `github.com-wzhtoo` alias still selects your existing key. No global Git or SSH configuration was changed. To restore normal SSH later: `git config --local --unset core.sshCommand`.

Read [the project workflow](document/workflow.md) before making changes. Previous implementation batches and current limitations are recorded in [project history](document/project-history.md).
