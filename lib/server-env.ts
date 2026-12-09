import "server-only";

/**
 * Server-only access to secrets. The `server-only` import makes the build fail
 * if any Client Component (or anything it imports) ever pulls this file in, so
 * the key can never end up in the browser bundle.
 */
export function getApiKey(): string {
  const key = process.env.API_KEY;
  if (!key) {
    throw new Error("API_KEY is not set. Add it to .env.local (see .env.example).");
  }
  return key;
}
