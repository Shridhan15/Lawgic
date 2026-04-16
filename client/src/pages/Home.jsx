// src/pages/Home.jsx
import ChatBox from "../components/ChatBox";
import ArtifactPanel from "../components/ArtifactPanel";
import { useArtifactStore } from "../store/artifactStore";

const Home = () => {
  const { content } = useArtifactStore();

  // The panel is active only if there's text in the artifact content
  const isArtifactActive = content.length > 0;

  return (
    <div className="h-screen flex bg-gray-50 overflow-hidden transition-all duration-300">
      {/* Left Panel: Conditionally rendered based on isArtifactActive */}
      {isArtifactActive && (
        <div className="w-2/3 h-full border-r border-gray-200 bg-white shadow-sm z-10 animate-fade-in">
          <ArtifactPanel />
        </div>
      )}

      {/* Right Panel: Chat Interface */}
      {/* If artifact is active, it takes 1/3 width. Otherwise, it centers beautifully taking up a readable width */}
      <div
        className={`h-full bg-white transition-all duration-300 ${isArtifactActive ? "w-1/3" : "w-full max-w-4xl mx-auto shadow-lg"}`}
      >
        <ChatBox />
      </div>
    </div>
  );
};

export default Home;
