import app from './app.js'
import { connectDB } from './config/database.js'

connectDB()

const port = Number(process.env.PORT) || 8080

app.listen(port, () =>
    console.log(`Servidor corriendo en el puerto ${port}`)
)