import dns from "node:dns"
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import authRoutes from "./features/authentication/auth.routes.js"

const app = express()
app.use(cors())
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }));
app.use("/api/auth",authRoutes);

export default app;