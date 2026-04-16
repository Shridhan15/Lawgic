import { useState } from "react";
import { useChatStore } from "../store/chatStore";
import { sendMessageToAI } from "../services/chatService";
import MessageBubble from "./MessageBubble";

const ChatBox = () => {
  const [input, setInput] = useState("");
  const { messages, addMessage, updateLastMessage } = useChatStore();

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };

    addMessage(userMessage);
 
    addMessage({ role: "assistant", content: "Thinking..." });

    const updatedMessages = [...messages, userMessage];
    const limitedMessages = updatedMessages.slice(-8);

    await sendMessageToAI(limitedMessages, (streamedText) => {
      updateLastMessage(streamedText); 
    });

    setInput("");
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-md w-[500px] h-[600px] flex flex-col">
      <div className="flex-1 overflow-y-auto mb-4">
        {messages.map((msg, index) => (
          <MessageBubble key={index} role={msg.role} content={msg.content} />
        ))}
      </div>

      <div className="flex gap-2">
        <input
          className="flex-1 border p-2 rounded"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          onClick={handleSend}
          className="bg-black text-white px-4 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatBox;
