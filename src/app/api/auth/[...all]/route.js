import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const mongoUri = process.env.MONGODB_URI || process.env.DATABASE_URL || "";
const client = mongoUri ? new MongoClient(mongoUri) : null;
const db = client ? client.db() : undefined;

const baseURL =
  process.env.BETTER_AUTH_URL ||
  process.env.NEXT_PUBLIC_APP_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const auth = betterAuth({
  baseURL,
  secret: process.env.BETTER_AUTH_SECRET || "dev-secret-change-in-production",
  ...(db
    ? {
        database: mongodbAdapter(db),
      }
    : {}),
  emailAndPassword: {
    enabled: true,
  },
});
