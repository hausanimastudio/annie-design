-- Annie Design: MVP schema, draft 2026-09-14. Applied by hand to Neon for now
-- (psql "$DATABASE_URL" -f db/schema.sql). Migrations tooling comes when the schema
-- changes a second time.

create table if not exists generations (
  id          bigserial primary key,
  created_at  timestamptz not null default now(),
  visitor_id  text not null,            -- cookie id before sign-up, email after (T29)
  email       text,
  locale      text not null default 'en',
  style_id    text not null,
  model       text not null,
  prompt      text not null,
  elapsed_ms  integer,
  cost_usd    numeric(8,5),
  status      text not null default 'ok', -- ok | error
  error       text,
  input_sha   text,                       -- sha256 of the uploaded photo, never the photo
  output_ref  text                        -- where the result is stored, once storage exists
);

create index if not exists generations_visitor_idx on generations (visitor_id, created_at desc);

create table if not exists leads (
  email       text primary key,
  created_at  timestamptz not null default now(),
  locale      text not null default 'en',
  source      text                        -- 'free-tier-wall' | 'consult-link' | ...
);
