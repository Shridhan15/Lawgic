import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  const sendMessage = async () => {
    const res = await fetch("http://localhost:5000/api/chat", {
      method: "POST",
      body: JSON.stringify({ message }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const reader = res.body.getReader();
    const decoder = new TextDecoder();

    let result = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      result += decoder.decode(value);
      setResponse(result);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Lawgic AI</h1>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask legal question..."
      />

      <button onClick={sendMessage}>Send</button>

      <p>
        <strong>Response:</strong> {response}
      </p>
    </div>
  );
}

export default App;
