import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { Pages } from './collections/Pages'
import { Features } from './collections/Features'
import { ContactSubmissions } from './collections/ContactSubmissions'
import { Media } from './collections/Media'
import { Navigation } from './collections/Navigation'
import { SiteSettings } from './globals/SiteSettings'

export default buildConfig({
  serverURL: process.env.NODE_ENV === 'production' 
    ? 'https://premier-payload-backend.workers.dev' 
    : 'http://localhost:8787',
  
  admin: {
    user: 'users',
    meta: {
      titleSuffix: '- Premier DIS Admin',
      favicon: '/favicon.ico',
    },
  },
  
  collections: [
    Pages,
    Features,
    ContactSubmissions,
    Media,
    Navigation,
    {
      slug: 'users',
      auth: true,
      admin: {
        useAsTitle: 'email',
      },
      fields: [
        {
          name: 'name',
          type: 'text',
        },
      ],
    },
  ],
  
  globals: [
    SiteSettings,
  ],
  
  db: sqliteAdapter({
    client: {
      url: process.env.NODE_ENV === 'production' 
        ? ':memory:' // D1 will override this
        : 'file:./local.db',
    },
  }),
  
  typescript: {
    outputFile: './payload-types.ts',
  },
})