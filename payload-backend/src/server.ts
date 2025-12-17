import payload from 'payload'
import config from './payload.config'

export interface Env {
  DB: D1Database
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    try {
      // Initialize Payload with D1 database binding
      await payload.init({
        config: {
          ...config,
          db: {
            ...config.db,
            client: {
              url: ':memory:', // D1 will be used instead
            },
          },
        },
        context: {
          db: env.DB, // D1 database binding
        },
      })

      // Handle the request through Payload
      return await payload.handleRequest(request)
    } catch (error) {
      console.error('Error handling request:', error)
      return new Response('Internal Server Error', { status: 500 })
    }
  },
}