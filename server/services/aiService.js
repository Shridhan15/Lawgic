import { streamText } from "ai";
import { groq } from "@ai-sdk/groq";

export const generateAIResponse = async (messages, res) => {
    const result = await streamText({
        model: groq("llama-3.1-8b-instant"),
        messages: [
            {
                role: "system",
                content: "You are a helpful legal assistant.",
            },
            ...messages,
        ],
    });

    result.pipeTextStreamToResponse(res);
};