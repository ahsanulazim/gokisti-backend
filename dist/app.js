import express, {} from "express";
import { configDotenv } from "dotenv";
configDotenv();
const app = express();
const port = Number(process.env.PORT) || 5000;
app.get("/", (req, res) => {
    res.send("Hello World!");
});
app.listen(port);
