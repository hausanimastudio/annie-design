// Neon Postgres over HTTP. Lazy so the app builds and runs without a database
// until T29 (free tier, generation log) needs one. Schema lives in db/schema.sql.
import { neon } from "@neondatabase/serverless";

export function isConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

export function sql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  return neon(url);
}
