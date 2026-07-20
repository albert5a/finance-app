import 'dotenv/config'
import express from 'express'

import { PostgresHelper } from './db/postgres/helper.js'

const app = express()

app.get('/', async (_req: express.Request, res: express.Response) => {
    const results = await PostgresHelper.query('SELECT * FROM users;')

    res.send(JSON.stringify(results))
})

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000')
})
