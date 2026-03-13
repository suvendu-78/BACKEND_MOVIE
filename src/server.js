import express from "express";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();

const Server = express();

Server.use(
  cors({
    origin: process.env.CORSO,
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
Server.use(express.urlencoded({ limit: "5gb", extended: true }));
Server.use(express.json({ limit: "10gb" }));

import router from "./Router/router.js";
Server.use("/api/v1/admin", router);

export default Server;
