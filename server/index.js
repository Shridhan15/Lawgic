import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { streamText } from "ai";
import { groq } from "@ai-sdk/groq";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// 🔥 Chat Route (Streaming)
app.post("/api/chat", async (req, res) => {
    try {
        const { message } = req.body;

        const result = await streamText({
            model: groq("llama-3.1-8b-instant"),
            messages: [
                {
                    role: "system",
                    content: "You are a helpful legal assistant.",
                },
                {
                    role: "user",
                    content: message,
                },
            ],
        });

        result.pipeTextStreamToResponse(res);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Error generating response" });
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});