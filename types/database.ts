export type Supermarket = {
  id: string;
  name: string;
  logo_url: string | null;
  created_at: string;
};

export type Product = {
  id: string;
  name: string;
  brand: string | null;
  category: string | null;
  unit: string | null;
  image_url: string | null;
  barcode: string | null;
  created_at: string;
};

export type Price = {
  id: string;
  product_id: string;
  supermarket_id: string;
  price: number;
  currency: string;
  updated_at: string;
};

/** Fila de la vista product_best_prices: precio más barato por producto. */
export type ProductBestPrice = {
  product_id: string;
  product_name: string;
  brand: string | null;
  category: string | null;
  unit: string | null;
  image_url: string | null;
  best_price: number;
  currency: string;
  supermarket_id: string;
  supermarket_name: string;
};

/** Precio de un producto en un supermercado concreto, para la pantalla de comparación. */
export type ProductPriceComparison = {
  price_id: string;
  price: number;
  currency: string;
  updated_at: string;
  supermarket_id: string;
  supermarket_name: string;
  supermarket_logo_url: string | null;
};

export type Database = {
  public: {
    Tables: {
      supermarkets: {
        Row: Supermarket;
        Insert: Omit<Supermarket, 'id' | 'created_at'> & { id?: string; created_at?: string };
        Update: Partial<Supermarket>;
      };
      products: {
        Row: Product;
        Insert: Omit<Product, 'id' | 'created_at'> & { id?: string; created_at?: string };
        Update: Partial<Product>;
      };
      prices: {
        Row: Price;
        Insert: Omit<Price, 'id' | 'updated_at'> & { id?: string; updated_at?: string };
        Update: Partial<Price>;
      };
    };
    Views: {
      product_best_prices: {
        Row: ProductBestPrice;
      };
    };
  };
};
