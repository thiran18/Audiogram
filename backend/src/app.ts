/*import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db";
connectDB();

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running...");
});

export default app;
*/
import dotenv from "dotenv";
dotenv.config();

import authRoutes from './routes/auth.routes.js';
import audiogramRoutes from './routes/audiogram.routes.js';

import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/audiograms", audiogramRoutes);

export default app;
