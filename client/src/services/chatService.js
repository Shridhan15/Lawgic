export const sendMessageToAI = async (messages, onStream) => {
    const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        body: JSON.stringify({ messages }),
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

        const chunk = decoder.decode(value);
        result += chunk;

        onStream(result); 
    }

    return result;
};