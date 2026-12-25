import { configDotenv } from "dotenv"
import express from "express"
import authRoutes from "./modules/auth/auth.routes"
import { errorHandler } from "./middleware/error.middleware"

const app = express()
configDotenv()

app.use("/api", authRoutes)


app.use(errorHandler)


export default app