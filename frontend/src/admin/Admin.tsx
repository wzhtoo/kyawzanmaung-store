import { useEffect, useState, type FormEvent } from 'react';
import { Alert, Button, Checkbox, FormControlLabel, MenuItem } from '@mui/material';
import {
  artworkCategories,
  artworkInputSchema,
  hasPermission,
  siteConfig,
  type Artwork,
  type ArtworkInput,
  type Dashboard,
  type Profile,
} from '@kzm/shared';
import { api, signIn } from '../api';
import { useCatalog } from '../hooks/useCatalog';
import { ArtworkImage } from '../components/ArtworkImage';
import {
  DataTable,
  ErrorState,
  FormFeedback,
  FormField,
  LoadingState,
  Modal,
} from '../components/common';

function Sidebar({ profile, onSignOut }: { profile: Profile; onSignOut: () => void }) {
  return (
    <aside className="admin-sidebar">
      <a href="/" className="admin-brand">
        {siteConfig.name}
        <small>Workshop manager</small>
      </a>
      <nav aria-label="Administration">
        <a
          href="/admin"
          aria-current="page"
          onClick={(event) => {
            event.preventDefault();
            document.getElementById('artworks')?.scrollIntoView();
          }}
        >
          Artworks
        </a>
        <a href="/">View website</a>
      </nav>
      <div className="admin-account">
        <p>
          {profile.email}
          <small>{profile.role}</small>
        </p>
        <Button onClick={onSignOut} variant="outlined">
          Sign out
        </Button>
      </div>
    </aside>
  );
}

function ArtworkEditor({
  artwork,
  token,
  onSaved,
}: {
  artwork: Artwork | null;
  token: string;
  onSaved: () => void;
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [fields, setFields] = useState<Record<string, string[]>>({});
  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const input = artworkInputSchema.safeParse({
      title: data.get('title'),
      category: data.get('category'),
      medium: data.get('medium'),
      description: data.get('description'),
      imageUrl: data.get('imageUrl'),
      featured: data.get('featured') === 'on',
      sortOrder: Number(data.get('sortOrder')),
      reference: artwork?.reference,
    });
    setError('');
    setFields({});
    if (!input.success) {
      const next: Record<string, string[]> = {};
      input.error.issues.forEach((issue) => {
        next[String(issue.path[0])] = [issue.message];
      });
      setFields(next);
      return;
    }
    setPending(true);
    try {
      await api.saveArtwork(token, input.data as ArtworkInput, artwork?.id);
      onSaved();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'The artwork could not be saved.');
    } finally {
      setPending(false);
    }
  };
  return (
    <form className="stack-form" onSubmit={save} noValidate>
      <FormField
        name="title"
        label="Title"
        defaultValue={artwork?.title ?? ''}
        required
        fieldErrors={fields}
        inputProps={{ maxLength: 120 }}
      />
      <FormField
        name="category"
        label="Category"
        select
        defaultValue={artwork?.category ?? 'people'}
        fieldErrors={fields}
      >
        {artworkCategories.map((category) => (
          <MenuItem key={category} value={category}>
            {siteConfig.categoryLabels[category]}
          </MenuItem>
        ))}
      </FormField>
      <FormField
        name="medium"
        label="Medium"
        defaultValue={artwork?.medium ?? ''}
        required
        fieldErrors={fields}
        inputProps={{ maxLength: 120 }}
      />
      <FormField
        name="description"
        label="Description"
        defaultValue={artwork?.description ?? ''}
        multiline
        minRows={3}
        required
        fieldErrors={fields}
        inputProps={{ maxLength: 2000 }}
      />
      <FormField
        name="imageUrl"
        label="Image URL (HTTPS)"
        defaultValue={artwork?.imageUrl ?? ''}
        helperText="Use the public URL of an original artwork export."
        fieldErrors={fields}
        inputProps={{ maxLength: 2048 }}
      />
      <FormField
        name="sortOrder"
        label="Display order"
        type="number"
        defaultValue={artwork?.sortOrder ?? 0}
        fieldErrors={fields}
        inputProps={{ min: 0, max: 10000 }}
      />
      <FormControlLabel
        control={<Checkbox name="featured" defaultChecked={artwork?.featured ?? true} />}
        label="Show in the main portfolio"
      />
      <Button variant="contained" disabled={pending} type="submit">
        {pending ? 'Saving…' : 'Save artwork'}
      </Button>
      <FormFeedback error={error} message="" />
    </form>
  );
}

export function Admin() {
  const [session, setSession] = useState<{ token: string; profile: Profile } | null>(null);
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const [stats, setStats] = useState<Dashboard | null>(null);
  const [editing, setEditing] = useState<Artwork | null | undefined>(undefined);
  const [saved, setSaved] = useState('');
  const catalog = useCatalog();

  useEffect(() => {
    if (!session) return;
    let active = true;
    void api
      .dashboard(session.token)
      .then((data) => {
        if (active) setStats(data);
      })
      .catch((reason: unknown) => {
        if (active)
          setError(reason instanceof Error ? reason.message : 'Could not load dashboard.');
      });
    return () => {
      active = false;
    };
  }, [session, saved]);

  const login = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    setPending(true);
    setError('');
    try {
      const token = await signIn(String(data.get('email')), String(data.get('password')));
      const profile = await api.me(token);
      setSession({ token, profile });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not sign in. Please try again.');
    } finally {
      setPending(false);
    }
  };

  if (!session)
    return (
      <main className="admin-login">
        <a href="/" className="text-link">
          {siteConfig.name}
        </a>
        <h1>Workshop sign-in</h1>
        <p>Manage your portfolio and original artwork.</p>
        <form className="stack-form" onSubmit={login}>
          <FormField
            label="Email address"
            name="email"
            type="email"
            autoComplete="username"
            required
          />
          <FormField
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
          <Button type="submit" variant="contained" disabled={pending}>
            {pending ? 'Signing in…' : 'Sign in'}
          </Button>
          <FormFeedback error={error} message="" />
        </form>
      </main>
    );

  return (
    <div className="admin-layout">
      <Sidebar
        profile={session.profile}
        onSignOut={() => {
          setSession(null);
          setStats(null);
          setError('');
          setSaved('');
        }}
      />
      <main id="artworks" className="admin-main">
        <div className="admin-header">
          <div>
            <p className="eyebrow">Aar Art Workshop</p>
            <h1>Your collection</h1>
          </div>
          {hasPermission(session.profile.role, 'artworks:write') && (
            <Button variant="contained" onClick={() => setEditing(null)}>
              Add artwork
            </Button>
          )}
        </div>
        {stats && (
          <div className="stat-grid">
            {Object.entries(stats).map(([label, value]) => (
              <div key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        )}
        {error && <Alert severity="error">{error}</Alert>}
        {saved && <Alert severity="success">Artwork saved.</Alert>}
        {catalog.loading ? (
          <LoadingState />
        ) : catalog.error ? (
          <ErrorState message={catalog.error} onRetry={() => void catalog.reload()} />
        ) : (
          <DataTable
            rows={catalog.catalog?.artworks ?? []}
            rowKey={(artwork) => artwork.id}
            columns={[
              {
                label: 'Artwork',
                render: (artwork) => (
                  <div className="table-artwork">
                    <ArtworkImage artwork={artwork} />
                    <span>{artwork.title}</span>
                  </div>
                ),
              },
              {
                label: 'Category',
                render: (artwork) => siteConfig.categoryLabels[artwork.category],
              },
              { label: 'Medium', render: (artwork) => artwork.medium },
              {
                label: 'Portfolio',
                render: (artwork) => (artwork.featured ? 'Featured' : 'Collection'),
              },
              {
                label: 'Actions',
                render: (artwork) => (
                  <Button onClick={() => setEditing(artwork)} aria-label={`Edit ${artwork.title}`}>
                    Edit
                  </Button>
                ),
              },
            ]}
          />
        )}
        <Modal
          title={editing ? 'Edit artwork' : 'Add artwork'}
          open={editing !== undefined}
          onClose={() => setEditing(undefined)}
        >
          {editing !== undefined && (
            <ArtworkEditor
              key={editing?.id ?? 'new'}
              artwork={editing}
              token={session.token}
              onSaved={() => {
                setEditing(undefined);
                setSaved(String(Date.now()));
                void catalog.reload();
              }}
            />
          )}
        </Modal>
      </main>
    </div>
  );
}
