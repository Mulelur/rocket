import type { AuthConfig } from "convex/server";

// Clerk is the identity provider for Convex.
// Set CLERK_JWT_ISSUER_DOMAIN in the Convex dashboard (Settings -> Environment
// Variables) to the "Issuer" URL of the Clerk JWT template named "convex",
// e.g. https://your-app.clerk.accounts.dev
const authConfig = {
  providers: [
    {
      domain: process.env.CLERK_JWT_ISSUER_DOMAIN!,
      applicationID: "convex",
    },
  ],
} satisfies AuthConfig;

export default authConfig;
