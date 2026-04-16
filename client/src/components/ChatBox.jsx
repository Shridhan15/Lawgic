import { useState } from "react";
import { useChatStore } from "../store/chatStore";
import { useArtifactStore } from "../store/artifactStore";
import { sendMessageToAI } from "../services/chatService";
import MessageBubble from "./MessageBubble";

const ChatBox = () => {
  const [input, setInput] = useState("");
  const { messages, addMessage, updateLastMessage } = useChatStore();
  const { appendArtifact, setGenerating, resetArtifact, setArtifact } =
    useArtifactStore();

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    addMessage(userMessage);
    addMessage({ role: "assistant", content: "Thinking…" });

    // Don't reset artifact immediately if we just want to chat.
    // We only update it if new artifact text comes in.
    setGenerating(true);

    const updatedMessages = [...messages, userMessage].slice(-8);

    await sendMessageToAI(updatedMessages, (accumulatedText) => {
      const artifactTag = "<artifact>";
      const closingTag = "</artifact>";

      // Check if the AI has started drafting an artifact
      if (accumulatedText.includes(artifactTag)) {
        // Split the text at the <artifact> tag
        const [chatText, docText] = accumulatedText.split(artifactTag);

        // Update the chat bubble with whatever the AI said BEFORE the tag
        updateLastMessage(chatText.trim());

        // Clean up the closing tag if the AI has finished generating it
        const cleanDocText = docText.replace(closingTag, "").trim();
        setArtifact("Legal Draft", cleanDocText);
      } else {
        // Normal chat conversation
        updateLastMessage(accumulatedText);
      }
    });

    setGenerating(false);
    setInput("");
  };

  return (
    <div className="flex flex-col h-full">
      {/* header */}
      <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-emerald-500" />
        <div>
          <p className="text-sm font-medium">Legal Assistant</p>
          <p className="text-xs text-gray-400">Logic · AI-powered</p>
        </div>
      </div>

      {/* messages */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
        {messages.map((msg, i) => (
          <MessageBubble key={i} role={msg.role} content={msg.content} />
        ))}
      </div>

      {/* input */}
      <div className="p-3 border-t border-gray-100 flex gap-2">
        <input
          className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Describe what you need…"
        />
        <button
          onClick={handleSend}
          className="bg-emerald-700 text-white text-sm px-4 rounded-lg hover:bg-emerald-800"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatBox;
