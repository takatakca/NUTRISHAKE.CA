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
