import dotenv from 'dotenv' 
import postgres from 'postgres'
import path from 'node:path'

dotenv.config({path: path.join(import.meta.dirname, '../.env')})

const connectionString = process.env.DATABASE_URL
console.log(connectionString)
const sql = postgres(connectionString)

export default sql