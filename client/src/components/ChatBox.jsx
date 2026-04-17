// src/components/ChatBox.jsx
import { useState } from "react";
import { useChatStore } from "../store/chatStore";
import { useArtifactStore } from "../store/artifactStore";
import { sendMessageToAI } from "../services/chatService";
import MessageBubble from "./MessageBubble";

const ChatBox = () => {
  const [input, setInput] = useState("");
  const { messages, addMessage, updateLastMessage } = useChatStore();

  // Bring in content and selectedText
  const { content, selectedText, setSelectedText, setGenerating, setArtifact } =
    useArtifactStore();

  const handleSend = async () => {
    if (!input.trim()) return;

    // 1. Create a clean message for the UI (what the user actually typed)
    const userMessageForUI = { role: "user", content: input };
    addMessage(userMessageForUI);
    addMessage({ role: "assistant", content: "Thinking…" });

    // 2. Create the hidden complex message for the AI if text is selected
    let messageTextForAI = input;

    if (selectedText) {
      messageTextForAI = `[EDIT REQUEST]
Here is the current document:
${content}

Target text to change: "${selectedText}"
User Instruction: ${input}

Please rewrite the document, modifying ONLY the target text based on the user's instruction. Keep the rest of the document exactly the same. Return the entire updated document wrapped in <artifact> and </artifact> tags.`;
    }

    const userMessageForAI = { role: "user", content: messageTextForAI };

    // We send the AI the complex message, not the UI one
    const updatedMessages = [...messages, userMessageForAI].slice(-8);

    setGenerating(true);
    setSelectedText(""); // Clear selection after sending

    await sendMessageToAI(updatedMessages, (accumulatedText) => {
      const artifactTag = "<artifact>";
      const closingTag = "</artifact>";

      if (accumulatedText.includes(artifactTag)) {
        const [chatText, docText] = accumulatedText.split(artifactTag);
        updateLastMessage(chatText.trim());
        const cleanDocText = docText.replace(closingTag, "").trim();
        setArtifact("Legal Draft (Edited)", cleanDocText);
      } else {
        updateLastMessage(accumulatedText);
      }
    });

    setGenerating(false);
    setInput("");
  };

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-emerald-500" />
        <div>
          <p className="text-sm font-medium">Legal Assistant</p>
          <p className="text-xs text-gray-400">Logic · AI-powered</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
        {messages.map((msg, i) => {
          if (msg.role === "assistant" && msg.content.trim() === "")
            return null;
          return (
            <MessageBubble key={i} role={msg.role} content={msg.content} />
          );
        })}
      </div>

      {/* Input Area */}
      <div className="p-3 border-t border-gray-100 flex flex-col gap-2 bg-white">
        {/* NEW: Show the selected text context to the user */}
        {selectedText && (
          <div className="p-2 bg-emerald-50 border border-emerald-100 rounded-lg flex justify-between items-start text-sm">
            <div className="flex-1 pr-4">
              <span className="font-semibold text-emerald-800 text-xs uppercase tracking-wider block mb-1">
                Targeting Edit
              </span>
              <span className="text-emerald-700 italic block line-clamp-2">
                "{selectedText}"
              </span>
            </div>
            <button
              onClick={() => setSelectedText("")}
              className="text-emerald-400 hover:text-emerald-700 p-1"
              title="Cancel Selection"
            >
              ✕
            </button>
          </div>
        )}

        <div className="flex gap-2">
          <input
            className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder={
              selectedText
                ? "How should I change this text?"
                : "Describe what you need…"
            }
          />
          <button
            onClick={handleSend}
            className="bg-emerald-700 text-white text-sm px-4 rounded-lg hover:bg-emerald-800 transition-colors"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBox;
