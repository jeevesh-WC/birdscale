import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import sharp from 'sharp'

import { collections } from './collections'
import { globals } from './globals'

import { requireEnv } from './lib/require-env'

/* checked before anything tries to connect, so a misconfigured deploy says so
   in one second rather than hanging until the host gives up */
requireEnv()

const dirname = path.dirname(fileURLToPath(import.meta.url))

export default buildConfig({
  admin: {
    user: 'users',
    meta: { titleSuffix: ' · Birdscale' },
  },
  collections,
  globals,
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',

      /* Give up on a connection rather than waiting indefinitely. A wrong host
         or a blocked port does not refuse the connection, it simply never
         answers, and the build then hangs until the host kills it. Ten seconds
         is generous for a pooled connection and turns a fifteen-minute silence
         into a readable error. */
      connectionTimeoutMillis: 10_000,

      /* Hostinger stops an idle app and wakes it per request, so connections
         churn. Keep the pool small and let idle ones go. */
      max: 10,
      idleTimeoutMillis: 30_000,
    },
  }),
  sharp,
  upload: { limits: { fileSize: 20_000_000 } },
})
