 
import { create } from "zustand";

export const useArtifactStore = create((set) => ({
    title: "",
    content: "",
    isGenerating: false,

    setGenerating: (status) => set({ isGenerating: status }),
    setArtifact: (title, content) => set({ title, content }),
    appendArtifact: (chunk) => set((state) => ({ content: state.content + chunk })),
    resetArtifact: () => set({ title: "", content: "", isGenerating: false }),
}));