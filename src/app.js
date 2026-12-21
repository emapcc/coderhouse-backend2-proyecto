import 'dotenv/config'
import express from 'express'
import eventsRouter from './routes/events.router.js'

const app = express()
app.use(express.json())
app.use('/api/events', eventsRouter)

export default app