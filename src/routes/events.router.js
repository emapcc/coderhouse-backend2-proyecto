import { Router } from 'express'
import { EventModel } from "../models/Event.js"

const router = Router()

router.get('/', async (req, res) => {
    try {
        const events = await EventModel.find()
        res.json(events)
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener eventos' })
    }
})

export default router