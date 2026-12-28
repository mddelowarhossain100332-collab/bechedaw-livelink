import { createAuthMiddleware, APIError } from "better-auth/api";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db(process.env.DB_NAME || "bechedaw");

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),
  emailAndPassword: { enabled: true, minPasswordLength: 6, autoSignIn: false },
  socialProviders: {
    google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET },
  },
  user: {
    modelName: "users", // the Express server reads the "users" collection
    additionalFields: {
      role: { type: "string", defaultValue: "user", input: true },
      sellerStatus: { type: "string", required: false, input: false },
      profileImage: { type: "string", required: false, input: true },
      businessName: { type: "string", required: false, input: false },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path === "/sign-up/email" && !/^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(ctx.body?.password || ""))
        throw new APIError("BAD_REQUEST", { message: "Password needs 6+ characters, one uppercase and one lowercase letter" });
    }),
  },
  databaseHooks: {
    user: {
      create: {
        // Signup can only create a user or a pending seller, never an admin.
        before: async (user) => {
          const seller = user.role === "seller";
          return { data: { ...user, role: seller ? "seller" : "user", ...(seller && { sellerStatus: "pending" }), profileImage: user.image || "" } };
        },
      },
      update: { before: async ({ role, sellerStatus, ...safe }) => ({ data: safe }) },
    },
  },
  // Express verifies these tokens through /api/auth/jwks
  plugins: [jwt({ jwt: { definePayload: ({ user }) => ({ id: user.id, email: user.email }) } })],
});
