import app from './app.js'
import { connectDB } from './config/database.js'
import config from './config/config.js'

await connectDB()

const port = config.port

app.listen(port, () =>
    console.log(`Servidor corriendo en el puerto ${port}`)
)