-- PostgreSQL (hébergé sur Coolify) — schéma prévu pour la commande en ligne.
-- NON déployé : Coolify est bloqué (Contabo, ticket 16240531435).
-- Aucune donnée de carte : le paiement passe par la caisse/les plateformes, jamais par ce schéma.
CREATE TABLE IF NOT EXISTS locations (
  id          text PRIMARY KEY,           -- ndg | saint-leonard | hochelaga
  name        text NOT NULL,
  street      text NOT NULL,
  postal_code text NOT NULL
);
CREATE TABLE IF NOT EXISTS orders (
  id            bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  location_id   text NOT NULL REFERENCES locations(id),
  channel       text NOT NULL CHECK (channel IN ('pickup', 'delivery')),
  status        text NOT NULL DEFAULT 'received' CHECK (status IN ('received','preparing','ready','completed','cancelled')),
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  total_cents   integer NOT NULL CHECK (total_cents >= 0),
  created_at    timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS order_items (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_id    bigint NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  item_id     text NOT NULL,              -- id du catalogue v3 (data/catalogue.json)
  format      text,
  quantity    integer NOT NULL CHECK (quantity > 0),
  unit_cents  integer NOT NULL CHECK (unit_cents >= 0)
);
CREATE INDEX IF NOT EXISTS orders_location_created_idx ON orders (location_id, created_at DESC);
CREATE INDEX IF NOT EXISTS order_items_order_idx ON order_items (order_id);

-- Customer registration foundation; no promotion enabled.
CREATE TABLE IF NOT EXISTS customers (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 email text NOT NULL UNIQUE CHECK (email = lower(btrim(email))),
 locale text NOT NULL CHECK (locale IN ('fr','en','es')),
 verified_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS customer_verification_tokens (
 token_hash text PRIMARY KEY,
 customer_id bigint NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
 expires_at timestamptz NOT NULL,
 consumed_at timestamptz
);
CREATE TABLE IF NOT EXISTS customer_sessions (
 token_hash text PRIMARY KEY,
 customer_id bigint NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
 expires_at timestamptz NOT NULL
);

-- Saved order templates: customer-owned, never executable orders or price guarantees.
CREATE TABLE IF NOT EXISTS customer_order_favorites (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 customer_id bigint NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
 label text NOT NULL CHECK (char_length(label) BETWEEN 1 AND 80),
 location_id text NOT NULL REFERENCES locations(id),
 channel text NOT NULL CHECK (channel IN ('pickup','delivery')),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS customer_order_favorite_items (
 favorite_id bigint NOT NULL REFERENCES customer_order_favorites(id) ON DELETE CASCADE,
 line_no integer NOT NULL CHECK (line_no > 0),
 item_id text NOT NULL,
 format text,
 quantity integer NOT NULL CHECK (quantity BETWEEN 1 AND 99),
 PRIMARY KEY (favorite_id,line_no)
);
CREATE INDEX IF NOT EXISTS customer_order_favorites_owner_idx ON customer_order_favorites(customer_id);
