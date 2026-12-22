import mongoose from 'mongoose'
import config from './config.js'

export const connectDB = async () => {
    try {
        await mongoose.connect(config.mongoUrl)
        console.log('Base de datos conectada')
    } catch (error) {
        console.error('Error al conectar MongoDB', error.message)
    }
}