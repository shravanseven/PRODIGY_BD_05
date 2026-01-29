import express from "express";
import cors from "cors";

const app = express();

//global middleware
app.use(cors());
app.use(express.json());

//health check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "Ok",
        message: "Hi from the server"
    });
});

export default app;