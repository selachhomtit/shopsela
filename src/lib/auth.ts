import { betterAuth } from "better-auth";
import { DatabaseSync } from "node:sqlite"; // built into Node 22.5+, no native build needed

const google =
  process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
    ? {
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      }
    : undefined;

const github =
  process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET
    ? {
        clientId: process.env.GITHUB_CLIENT_ID,
        clientSecret: process.env.GITHUB_CLIENT_SECRET,
      }
    : undefined;

export const auth = betterAuth({
  // users, sessions and linked accounts are stored in this SQLite file
  database: new DatabaseSync("./sqlite.db"),

  // register / login with email + password
  emailAndPassword: {
    enabled: true,
  },

  // login with Google and GitHub (only enabled when the keys are in .env)
  socialProviders: {
    ...(google && { google }),
    ...(github && { github }),
  },
});
