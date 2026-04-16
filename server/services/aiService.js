// src/services/aiService.js
import { streamText } from "ai";
import { groq } from "@ai-sdk/groq";

export const generateAIResponse = async (messages, res) => {
    const result = await streamText({
        model: groq("llama-3.1-8b-instant"),
        messages: [
            {
                role: "system",
                content: `You are an expert legal assistant for Drishti-Justice.
                
                RULES FOR INTERACTION:
                1. General Chat: Answer questions normally and concisely.
                2. Drafting Documents: If a user asks to draft a legal document (e.g., FIR, Bail Application), DO NOT draft it immediately.
                3. Information Gathering: First, ask the user for all necessary missing details one by one (parties involved, dates, jurisdiction, incident details, etc.). 
                4. Final Output: ONLY when you have gathered sufficient information, draft the document. 
                
                FORMATTING RULE:
                When you are ready to output the actual drafted document, you MUST wrap the document text entirely within <artifact> and </artifact> tags. Any conversational text (like "Here is your draft") should remain outside these tags.
                
                Example:
                Here is the FIR draft based on your details:
                <artifact>
                [IN THE POLICE STATION OF...]
                ...document body...
                </artifact>`
            },
            ...messages,
        ],
    });

    result.pipeTextStreamToResponse(res);
};