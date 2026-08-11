# Moomarket

App multiplataforma (Web, Android e iOS) para comparar precios de productos
entre supermercados y encontrar siempre la opción más económica.

## Stack

- [Expo](https://expo.dev) + [React Native](https://reactnative.dev) + TypeScript
- [Expo Router](https://docs.expo.dev/router/introduction/) (navegación por archivos, funciona igual en web y nativo)
- [Supabase](https://supabase.com) (PostgreSQL + API + Auth) como backend

## Estructura del proyecto

```
app/                    Pantallas (Expo Router: cada archivo es una ruta)
  (tabs)/
    index.tsx            Lista/búsqueda de productos con el precio más barato
    supermarkets.tsx      Lista de supermercados
  product/[id].tsx        Comparativa de precios de un producto por supermercado
components/              Componentes de UI reutilizables
hooks/                    Hooks de acceso a datos (Supabase)
lib/                      Cliente de Supabase y utilidades
types/                    Tipos TypeScript de la base de datos
supabase/
  migrations/0001_init.sql  Esquema: supermarkets, products, prices + vista product_best_prices
  seed.sql                  Datos de ejemplo (3 supermercados, 10 productos)
```

## Puesta en marcha

### 1. Instalar dependencias

```bash
npm install
```

### 2. Crear el proyecto de Supabase

1. Crea un proyecto gratuito en [app.supabase.com](https://app.supabase.com).
2. Abre **SQL Editor** y ejecuta el contenido de `supabase/migrations/0001_init.sql`.
3. Ejecuta después el contenido de `supabase/seed.sql` para cargar datos de ejemplo.
   - (Alternativa con la [Supabase CLI](https://supabase.com/docs/guides/cli): `supabase link` y `supabase db push`.)
4. En **Project Settings → API**, copia la `Project URL` y la clave `anon public`.

### 3. Configurar variables de entorno

```bash
cp .env.example .env
```

Rellena `.env` con la URL y la clave anónima del proyecto Supabase.

### 4. Arrancar la app

```bash
npm run web       # navegador
npm run android   # emulador/dispositivo Android (requiere Android Studio o Expo Go)
npm run ios       # simulador iOS (requiere macOS) o Expo Go
```

También puedes usar `npm start` y escanear el QR con la app **Expo Go** en tu móvil.

## Datos reales

`supabase/seed.sql` contiene datos ficticios solo para poder probar la app.
Cuando tengas una fuente real (scraping, API o CSV de cada supermercado),
sustitúyelo por un proceso de ingesta que haga `upsert` en las tablas
`products` y `prices` siguiendo el mismo esquema.

## Próximos pasos sugeridos

- Autenticación de usuarios (Supabase Auth) para listas de la compra favoritas.
- Job periódico (Supabase Edge Functions / cron) que actualice `prices` desde fuentes reales.
- Filtro por categoría y ordenación por precio/unidad en la pantalla de productos.
- Build nativo con [EAS Build](https://docs.expo.dev/build/introduction/) para publicar en Play Store / App Store.
