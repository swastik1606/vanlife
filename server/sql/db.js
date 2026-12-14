import dotenv from 'dotenv'
import postgres from 'postgres'
import path from 'node:path'
import pg from 'pg'

dotenv.config({ path: path.join(import.meta.dirname, '../.env') })

const connectionString = process.env.DATABASE_URL
const sql = postgres(connectionString, {max: 1, prepare: false, ssl: 'require'})

export const pool = new pg.Pool({
    connectionString,
    max: 1,
    ssl: { rejectUnauthorized: false }
})

export default sql