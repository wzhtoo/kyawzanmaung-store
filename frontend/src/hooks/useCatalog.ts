import { useCallback, useEffect, useState } from 'react';
import type { Catalog } from '@kzm/shared';
import { api } from '../api';

export function useCatalog() {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const reload = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setCatalog(await api.catalog());
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'The collection could not be loaded.');
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    void reload();
  }, [reload]);
  return { catalog, error, loading, reload };
}
