import { configDotenv } from "dotenv";
import app from "./src/app.js";
import { connectDB } from "./src/config/db.js";

configDotenv()

const main = async () => {

    const PORT = process.env.PORT || 3000;

    await connectDB();

    app.listen(PORT, () => {
        console.log("App listening on port 3000")
    })
}

main();