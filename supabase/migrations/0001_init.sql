-- Esquema inicial: supermercados, productos y precios, para comparar
-- precios entre supermercados y encontrar siempre la opción más económica.

create extension if not exists "pgcrypto";

create table if not exists supermarkets (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  logo_url text,
  created_at timestamptz not null default now()
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  brand text,
  category text,
  unit text,
  image_url text,
  barcode text unique,
  created_at timestamptz not null default now()
);

create table if not exists prices (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products (id) on delete cascade,
  supermarket_id uuid not null references supermarkets (id) on delete cascade,
  price numeric(10, 2) not null check (price >= 0),
  currency text not null default 'EUR',
  updated_at timestamptz not null default now(),
  unique (product_id, supermarket_id)
);

create index if not exists prices_product_id_idx on prices (product_id);
create index if not exists prices_supermarket_id_idx on prices (supermarket_id);
create index if not exists products_category_idx on products (category);
create index if not exists products_name_idx on products (lower(name));

-- Vista con el precio más barato de cada producto y en qué supermercado está,
-- usada por la pantalla principal para mostrar siempre la opción más económica.
create or replace view product_best_prices as
select distinct on (p.id)
  p.id as product_id,
  p.name as product_name,
  p.brand,
  p.category,
  p.unit,
  p.image_url,
  pr.price as best_price,
  pr.currency,
  s.id as supermarket_id,
  s.name as supermarket_name
from products p
join prices pr on pr.product_id = p.id
join supermarkets s on s.id = pr.supermarket_id
order by p.id, pr.price asc;

-- Datos de precios y productos: lectura pública, sin escritura para el cliente anónimo.
alter table supermarkets enable row level security;
alter table products enable row level security;
alter table prices enable row level security;

create policy "supermarkets_public_read" on supermarkets
  for select using (true);

create policy "products_public_read" on products
  for select using (true);

create policy "prices_public_read" on prices
  for select using (true);
