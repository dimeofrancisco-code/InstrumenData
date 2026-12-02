import { neon } from "@neondatabase/serverless";

export function getDb() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL no está configurada.");
  }

  return neon(process.env.DATABASE_URL);
}

export async function ensureInstrumentsTable() {
  const sql = getDb();
  await sql`CREATE EXTENSION IF NOT EXISTS pgcrypto`;
  await sql`
    CREATE TABLE IF NOT EXISTS instruments (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      person_name TEXT NOT NULL,
      instrument_name TEXT NOT NULL,
      part_number TEXT NOT NULL,
      serial_number TEXT NOT NULL,
      photo_url TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
}
