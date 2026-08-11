-- Datos de ejemplo para poder probar la comparación de precios de inmediato.
-- Sustituye esto por datos reales (scraping/API/CSV) cuando los tengas.

insert into supermarkets (name, logo_url) values
  ('Mercadona', null),
  ('Carrefour', null),
  ('Lidl', null)
on conflict (name) do nothing;

insert into products (name, brand, category, unit, barcode) values
  ('Leche entera', 'Hacendado', 'Lácteos', '1L', '8410000000001'),
  ('Huevos frescos L', 'Granja Suárez', 'Lácteos', '12 uds', '8410000000002'),
  ('Pan de molde blanco', 'Bimbo', 'Panadería', '460g', '8410000000003'),
  ('Aceite de oliva virgen extra', 'Hacendado', 'Aceites', '1L', '8410000000004'),
  ('Arroz redondo', 'Hacendado', 'Arroz y pasta', '1kg', '8410000000005'),
  ('Pasta espagueti', 'Gallo', 'Arroz y pasta', '500g', '8410000000006'),
  ('Tomate frito', 'Orlando', 'Conservas', '390g', '8410000000007'),
  ('Manzanas Golden', 'Fresco', 'Frutas y verduras', '1kg', '8410000000008'),
  ('Pechuga de pollo', 'Fresco', 'Carnicería', '1kg', '8410000000009'),
  ('Yogur natural', 'Danone', 'Lácteos', 'Pack 8', '8410000000010')
on conflict (barcode) do nothing;

-- Precio en cada supermercado. Los tres supermercados no siempre tienen el
-- mismo precio, para poder comprobar que la comparación elige el más barato.
insert into prices (product_id, supermarket_id, price, currency)
select p.id, s.id, v.price, 'EUR'
from (values
  ('8410000000001', 'Mercadona', 0.95),
  ('8410000000001', 'Carrefour', 1.05),
  ('8410000000001', 'Lidl', 0.89),

  ('8410000000002', 'Mercadona', 2.35),
  ('8410000000002', 'Carrefour', 2.55),
  ('8410000000002', 'Lidl', 2.20),

  ('8410000000003', 'Mercadona', 1.15),
  ('8410000000003', 'Carrefour', 1.25),
  ('8410000000003', 'Lidl', 1.10),

  ('8410000000004', 'Mercadona', 5.80),
  ('8410000000004', 'Carrefour', 6.20),
  ('8410000000004', 'Lidl', 5.65),

  ('8410000000005', 'Mercadona', 1.05),
  ('8410000000005', 'Carrefour', 1.15),
  ('8410000000005', 'Lidl', 0.99),

  ('8410000000006', 'Mercadona', 0.75),
  ('8410000000006', 'Carrefour', 0.85),
  ('8410000000006', 'Lidl', 0.79),

  ('8410000000007', 'Mercadona', 1.10),
  ('8410000000007', 'Carrefour', 1.20),
  ('8410000000007', 'Lidl', 1.05),

  ('8410000000008', 'Mercadona', 1.60),
  ('8410000000008', 'Carrefour', 1.75),
  ('8410000000008', 'Lidl', 1.55),

  ('8410000000009', 'Mercadona', 6.50),
  ('8410000000009', 'Carrefour', 6.95),
  ('8410000000009', 'Lidl', 6.30),

  ('8410000000010', 'Mercadona', 1.80),
  ('8410000000010', 'Carrefour', 1.95),
  ('8410000000010', 'Lidl', 1.70)
) as v(barcode, supermarket_name, price)
join products p on p.barcode = v.barcode
join supermarkets s on s.name = v.supermarket_name
on conflict (product_id, supermarket_id)
do update set price = excluded.price, updated_at = now();
