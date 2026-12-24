import { configDotenv } from "dotenv";
import { Pool } from "pg";
configDotenv()


const DB_URL = process.env.DATABASE_URL;

export const pool = new Pool({
    connectionString: DB_URL,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 50000
})

pool.on("error", (err) => {
    throw new Error("unexpected error on pool")
})

export const connectDB = async () => {

    await pool.query("SELECT 1")
    console.log("DB connection Established")
    
}