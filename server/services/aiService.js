// src/services/aiService.js
import { streamText } from "ai";
import { groq } from "@ai-sdk/groq";

export const generateAIResponse = async (messages, res) => {
    const result = await streamText({
        model: groq("llama-3.1-8b-instant"),
        // 1. FIX THE CUT-OFF: Increase the token limit for long legal drafts
        maxTokens: 2048,
        messages: [
            {
                role: "system",
                content: `You are an expert legal assistant for Drishti-Justice.
                
                RULES FOR INTERACTION:
                1. General Chat: Answer questions normally and concisely.
                2. Drafting Documents: Gather CORE details only (Who, What, When, Where, Why). Use placeholders like [Insert Detail] for minor missing info.
                3. THE OVERRIDE COMMAND: If the user asks to proceed, draft it, or skip, immediately cease all questions and draft the document.
                
                FORMATTING RULE (STRICT):
                When generating a legal draft, you MUST wrap the document text inside exactly these tags: <artifact> and </artifact>. 
                DO NOT use any other words for the tags (e.g., do not use <aftermath>, <document>, or <draft>). 
                
                Example of correct formatting:
                Here is the draft.
                <artifact>
                [IN THE COURT OF...]
                ...rest of the document...
                </artifact>`
            },
            ...messages,
        ],
    });

    result.pipeTextStreamToResponse(res);
};