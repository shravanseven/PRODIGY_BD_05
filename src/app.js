import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js"

const app = express();

//global middleware
app.use(cors());
app.use(express.json());

app.use("api/auth", authRoutes);

//health check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "Ok",
        message: "Hi from the server"
    });
});

export default app;