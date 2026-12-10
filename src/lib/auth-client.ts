import { createAuthClient } from "better-auth/react";

// same domain as the Next.js app, so no baseURL is needed
export const authClient = createAuthClient();
