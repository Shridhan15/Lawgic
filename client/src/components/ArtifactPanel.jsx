// src/components/ArtifactPanel.jsx
import { useArtifactStore } from "../store/artifactStore";

const ArtifactPanel = () => {
  const { title, content, isGenerating, setSelectedText } = useArtifactStore();

  const handleMouseUp = () => {
    const selection = window.getSelection().toString().trim();
    if (selection.length > 0) {
      setSelectedText(selection);
    }
  };

  // Empty state
  if (!content && !isGenerating) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-gray-400 bg-gray-50/50">
        <svg
          className="w-12 h-12 mb-4 text-gray-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        <p>Legal drafts and documents will appear here...</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="px-8 py-4 border-b border-gray-100 bg-white">
        <h2 className="text-xl font-semibold text-gray-800">
          {title || "Generated Document"}
        </h2>
      </div>

      {/* Added onMouseUp here */}
      <div
        className="flex-1 p-8 overflow-y-auto whitespace-pre-wrap font-serif text-gray-700 leading-relaxed selection:bg-emerald-200"
        onMouseUp={handleMouseUp}
      >
        {content}
        {isGenerating && (
          <span className="inline-block w-2 h-4 ml-1 bg-emerald-500 animate-pulse" />
        )}
      </div>
    </div>
  );
};

export default ArtifactPanel;
