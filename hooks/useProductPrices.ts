import { useCallback, useEffect, useState } from 'react';

import { supabase } from '../lib/supabase';
import type { Product, ProductPriceComparison } from '../types/database';

type PriceRow = {
  id: string;
  price: number;
  currency: string;
  updated_at: string;
  supermarket: { id: string; name: string; logo_url: string | null } | null;
};

export function useProductPrices(productId: string | undefined) {
  const [product, setProduct] = useState<Product | null>(null);
  const [prices, setPrices] = useState<ProductPriceComparison[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!productId) return;
    setLoading(true);
    setError(null);

    const [productResult, pricesResult] = await Promise.all([
      supabase.from('products').select('*').eq('id', productId).single(),
      supabase
        .from('prices')
        .select('id, price, currency, updated_at, supermarket:supermarkets(id, name, logo_url)')
        .eq('product_id', productId)
        .order('price', { ascending: true }),
    ]);

    if (productResult.error) {
      setError(productResult.error.message);
      setLoading(false);
      return;
    }
    if (pricesResult.error) {
      setError(pricesResult.error.message);
      setLoading(false);
      return;
    }

    setProduct(productResult.data);
    setPrices(
      ((pricesResult.data ?? []) as unknown as PriceRow[])
        .filter((row) => row.supermarket)
        .map((row) => ({
          price_id: row.id,
          price: row.price,
          currency: row.currency,
          updated_at: row.updated_at,
          supermarket_id: row.supermarket!.id,
          supermarket_name: row.supermarket!.name,
          supermarket_logo_url: row.supermarket!.logo_url,
        }))
    );
    setLoading(false);
  }, [productId]);

  useEffect(() => {
    load();
  }, [load]);

  return { product, prices, loading, error, refresh: load };
}
