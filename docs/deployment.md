# Supabase → Render → Vercel

## 1. Supabase

1. Create/select a Supabase project.
2. Apply `supabase/migrations/202611280001_initial.sql` in the project's SQL editor (once), or through the Supabase migration CLI in your normal deployment workflow.
3. Set `backend/.env`: `DEMO_MODE=false`, `SUPABASE_URL`, and `SUPABASE_SECRET_KEY` (a backend secret key or legacy service-role key). Never prefix a secret with `VITE_`.
4. Run `npm run build -w shared`, then `npm run seed -w backend`. Seed uses the shared sample catalog and never overwrites existing IDs. It is optional if you want an empty catalog.
5. In Supabase Auth, create your administrator using your own email/password. Obtain its user UUID.
6. Bootstrap that user's role using the SQL editor:

```sql
insert into public.profiles (id, role)
values ('REPLACE_WITH_AUTH_USER_UUID', 'admin')
on conflict (id) do update set role = excluded.role;
```

There is no public role-change endpoint. New/unassigned authenticated users are visitors. Browser metadata and caller-provided roles are never trusted.

Set `frontend/.env.local`: `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` (publishable key or legacy anon key). The frontend uses the Supabase Auth HTTPS endpoint and holds the returned access token in memory only. Reloading the admin page requires sign-in again; expired sessions require sign-in again. Public visitors need no account.

All application tables have RLS enabled and no anon/authenticated table grants. The backend alone accesses them with its privileged key. Do not add public policies for newsletter, enquiries, or profiles.

The newsletter records a consented address; no email campaign provider or automatic outgoing email is configured. Contact enquiries are stored in Supabase. View enquiries/subscribers in the Supabase table editor; the admin UI currently shows their counts only.

## 2. Render backend

Connect `wzhtoo/kyawzanmaung-store` to Render and use the root `render.yaml` Blueprint. Keep repository root as the service root so npm workspaces can build `shared`.

| Setting | Value |
| --- | --- |
| Build | `npm ci --include=dev && npm run build:backend` |
| Start | `npm run start -w backend` |
| Health check | `/health` |
| Node | 24 |
| `NODE_ENV` | `production` |
| `DEMO_MODE` | `false` |
| `SUPABASE_URL` | Your project URL |
| `SUPABASE_SECRET_KEY` | Backend secret/service-role key |
| `CORS_ORIGINS` | Your exact Vercel/custom HTTPS origin(s), comma-separated |

Render supplies `PORT`; the server binds to it. The explicit origin list prevents arbitrary browser access. Add only the deployment origins you use. Deploy the configured backend and check `/health` returns `{"status":"ok","mode":"live"}`. Health confirms the process; verify `/api/v1/catalog` as well to confirm database access.

## 3. Vercel frontend

Import the same GitHub repository. Keep the project root at the repository root, with Framework Preset **Other**; root `vercel.json` defines the build/output/rewrite behavior.

| Setting | Value |
| --- | --- |
| Install | `npm ci --include=dev` |
| Build | `npm run build:frontend` |
| Output | `frontend/dist` |
| `VITE_API_BASE_URL` | `https://YOUR-RENDER-SERVICE.onrender.com/api/v1` |
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Public publishable/anon key |

Set the values before building. `VITE_` values are bundled into browser assets. Never include the backend secret key. After Vercel assigns the final origin, put it into Render's `CORS_ORIGINS` and redeploy the backend. For preview deployments, add the specific preview origin; do not use `*`.

## Release verification

- Run `npm run check` and `npm audit` locally/CI.
- Confirm `/api/v1/catalog` returns `mode: live` and the expected artwork.
- Submit a newsletter opt-in and an enquiry, then verify database rows. Repeated newsletter email should remain one row.
- Sign in at `/admin`; confirm a visitor is rejected and an editor/admin can create/edit artwork.
- Verify unknown routes and malformed requests do not expose internal errors or secrets.
- Confirm the supplied local assets render and approve final captions/content. If the initial catalog was seeded before the asset update, rerun the insert-only seed to add the Frames/footer works without overwriting edits.
- Perform the iPhone/browser checks in `compatibility.md`.

No migrations have been executed against a live database, and no hosting accounts were changed as part of this local implementation.
