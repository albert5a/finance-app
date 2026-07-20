import 'dotenv/config'

import pg from 'pg'
import type { QueryResultRow } from 'pg'

const { Pool } = pg

const getEnv = (name: string): string => {
    const value = process.env[name]

    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`)
    }

    return value
}

const postgresPort = Number(getEnv('POSTGRES_PORT'))

if (Number.isNaN(postgresPort)) {
    throw new Error('POSTGRES_PORT must be a number')
}

export const pool = new Pool({
    user: getEnv('POSTGRES_USER'),
    password: getEnv('POSTGRES_PASSWORD'),
    host: getEnv('POSTGRES_HOST'),
    port: postgresPort,
    database: getEnv('POSTGRES_DB'),
})

export const PostgresHelper = {
    query: async <R extends QueryResultRow = QueryResultRow>(
        query: string,
        params?: unknown[],
    ): Promise<R[]> => {
        const client = await pool.connect()
        try {
            const results = await client.query<R, unknown[]>(query, params)
            return results.rows
        } finally {
            client.release()
        }
    },
}
