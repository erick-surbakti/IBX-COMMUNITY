import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required to use the members API.");
}

declare global {
  var indoboxPool: Pool | undefined;
}

export const db = global.indoboxPool ?? new Pool({ connectionString });

if (process.env.NODE_ENV !== "production") {
  global.indoboxPool = db;
}
