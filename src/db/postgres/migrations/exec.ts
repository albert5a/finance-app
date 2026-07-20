import 'dotenv/config'
import { pool } from '../helper.ts'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const execMigration = async () => {
    const filePath: string = path.join(__dirname, '01-init.sql')
    const script: string = fs.readFileSync(filePath, 'utf8')
    const client = await pool.connect()
    try {
        await client.query(script)
        console.log(`Migration  executed successfully.`)
    } catch (error) {
        console.error(`Error executing migration`, error)
    } finally {
        client.release()
    }
}

execMigration()
export { execMigration }
