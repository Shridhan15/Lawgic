// src/store/artifactStore.js
import { create } from "zustand";

export const useArtifactStore = create((set) => ({
    title: "",
    content: "",
    isGenerating: false,
    selectedText: "", 

    setGenerating: (status) => set({ isGenerating: status }),
    setArtifact: (title, content) => set({ title, content }),
    appendArtifact: (chunk) => set((state) => ({ content: state.content + chunk })),
    resetArtifact: () => set({ title: "", content: "", isGenerating: false }),
    setSelectedText: (text) => set({ selectedText: text }), // New action
}));