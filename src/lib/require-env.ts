/* Fails the build immediately, and legibly, when the app is misconfigured.
 *
 * Without this, a missing DATABASE_URI does not announce itself: Payload's
 * Postgres adapter retries a connection that will never succeed, and the build
 * hangs until the host kills it. What you get is fifteen minutes of nothing
 * followed by "Failed to build the application", which says nothing about the
 * cause. One second and a sentence is better.
 */
const REQUIRED = ['DATABASE_URI', 'PAYLOAD_SECRET'] as const

export function requireEnv() {
  const missing = REQUIRED.filter((k) => !process.env[k]?.trim())
  if (!missing.length) return

  const msg = [
    '',
    '────────────────────────────────────────────────────────────',
    ' Birdscale cannot start: required environment variables are missing.',
    '',
    ...missing.map((k) => `   ${k} is not set`),
    '',
    ' In Hostinger: your app > Environment variables.',
    ' DATABASE_URI must be the Supabase SESSION POOLER connection string.',
    ' PAYLOAD_SECRET can be any long random string.',
    '',
    ' See DEPLOY.md for the full list.',
    '────────────────────────────────────────────────────────────',
    '',
  ].join('\n')

  throw new Error(msg)
}
