import { generateAIResponse } from "../services/aiService.js";

export const handleChat = async (req, res) => {
    try {
        // console.log("BODY:", req.body);
        const { messages } = req.body;

        await generateAIResponse(messages, res);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Error generating response" });
    }
};