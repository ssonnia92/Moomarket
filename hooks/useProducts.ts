import { useCallback, useEffect, useState } from 'react';

import { supabase } from '../lib/supabase';
import type { ProductBestPrice } from '../types/database';

export function useProducts(search: string) {
  const [products, setProducts] = useState<ProductBestPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    let query = supabase
      .from('product_best_prices')
      .select('*')
      .order('product_name', { ascending: true });

    if (search.trim()) {
      query = query.ilike('product_name', `%${search.trim()}%`);
    }

    const { data, error: queryError } = await query;

    if (queryError) {
      setError(queryError.message);
    } else {
      setProducts(data ?? []);
    }
    setLoading(false);
  }, [search]);

  useEffect(() => {
    load();
  }, [load]);

  return { products, loading, error, refresh: load };
}
