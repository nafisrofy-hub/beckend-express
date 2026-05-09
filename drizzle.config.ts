import { defineConfig } from "drizzle-kit";
import 'dotenv/config';
import { db } from "./src/db";
import { url } from "node:inspector";

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
}); 