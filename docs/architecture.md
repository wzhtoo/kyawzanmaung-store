# Maintenance boundaries

## Sources of truth

| Concern | Location |
| --- | --- |
| API payload schemas and inferred TS types | `shared/src/contracts.ts` |
| Roles and permission decisions | `shared/src/permissions.ts` |
| Brand, navigation, categories, curated collections | `shared/src/config.ts` |
| Original image URLs, intrinsic sizes, thumbnail variants | `shared/src/assets.ts` |
| Initial sample catalog | `shared/src/catalog.ts` |
| Live artwork/content records | Supabase tables, after initial seed |
| Runtime environment validation | `backend/src/config.ts` |
| Database constraints and access boundary | `supabase/migrations/` |

The seed is insert-only and is not reapplied as an alternate content source. Backend repositories select either explicit read-only demo mode or live Supabase mode. The browser always reads the API and never silently falls back to demo after an API failure.

## Request flow

Public UI → typed API client → Express schema validation → repository → Supabase.

Admin sign-in → Supabase Auth HTTPS endpoint → in-memory token → Express `getUser(token)` verification → server-loaded profile role → shared permission map → repository.

Supabase admin client does not persist sessions and never adopts a caller's browser session. Tables deny direct anon/authenticated access; the backend service key owns database access. CORS is an explicit list, not an authorization substitute. No authentication tokens or personal form contents are written to application logs.

## Reuse and separation

`Header`, `Sidebar`, `DataTable`, `FormField`, `LoadingState`, `Modal`, `ArtworkImage`, `CategoryFilter`, and `SectionHeading` implement shared presentation. `useSubmission` handles public form validation, pending state, errors, and reset-on-success. The API client parses responses against the same schemas as the server. Repositories isolate persistence and are replaceable in tests.

Before each new batch, inspect existing functions/components with `rg`. After the batch, run `npm run audit:duplicates`; substantial changes also require `npm run check`. Do not add a second permissions map, copy API interfaces into the UI, or put Supabase credentials/database logic into a component.

## Current boundaries

- Admin manages artwork and shows newsletter/enquiry counts. Blog post management and a subscriber/enquiry inbox are not implemented in the CMS; records can be managed in the Supabase dashboard.
- Newsletter storage is not an email delivery system. There is no outgoing mail provider, commerce/payment flow, or invented purchase button.
- No delete endpoint is exposed; editing preserves artwork and enquiry references.
- Auth tokens are memory-only; there is no refresh-session persistence. Expired tokens produce an explicit sign-in error.
- The live database migration and hosted environments need verification with the user's configured services.
