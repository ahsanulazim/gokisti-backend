import express, { type Express, type Request, type Response } from "express";
import { configDotenv } from "dotenv";
configDotenv();

const app: Express = express();
const port: number = Number(process.env.PORT) || 5000;

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

app.listen(port);
