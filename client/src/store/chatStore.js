import { create } from "zustand";

export const useChatStore = create((set) => ({
    messages: [],

    addMessage: (message) =>
        set((state) => ({
            messages: [...state.messages, message],
        })),
 
    updateLastMessage: (content) =>
        set((state) => {
            const updated = [...state.messages];
            updated[updated.length - 1].content = content;
            return { messages: updated };
        }),
}));