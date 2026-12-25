
import React, { useState, useRef, useEffect } from "react";

import Welcome from "./components/Welcome";
import TreasureHuntPage from "./components/TreasureHuntPage";
import Memories from "./components/Memories";
import BirthdayUniverse from "./components/BirthdayUniverse";
import BirthdayCake from "./components/BirthdayCake";
import FinalSurprise from "./components/FinalSurprise";

import "./App.css";

function App() {
  const [page, setPage] = useState("welcome");

  const audioRef = useRef(null);

  // Stop background music when Final Surprise opens
  useEffect(() => {
    if (page === "final" && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [page]);

  // Start background music after PIN unlock
  const handleUnlock = () => {
    setPage("treasure");

    if (audioRef.current) {
      audioRef.current.play().catch((error) => {
        console.log("Audio playback failed:", error);
      });
    }
  };

  return (
    <div className="App">

      {/* Background Birthday Music */}
      <audio
        ref={audioRef}
        src="/audio/birthday-1.mpeg"
        loop
        preload="auto"
      />

      {/* Welcome Page */}
      {page === "welcome" && (
        <Welcome onUnlock={handleUnlock} />
      )}

      {/* Treasure Hunt Page */}
      {page === "treasure" && (
        <TreasureHuntPage
          onMemories={() => setPage("memories")}
        />
      )}

      {/* Memories Page */}
      {page === "memories" && (
        <Memories
          onNext={() => setPage("universe")}
        />
      )}

      {/* Birthday Universe Page */}
      {page === "universe" && (
        <BirthdayUniverse
          onNext={() => setPage("cake")}
        />
      )}

      {/* Birthday Cake Page */}
      {page === "cake" && (
        <BirthdayCake
          onFinalSurprise={() => setPage("final")}
        />
      )}

      {/* Final Surprise Page */}
      {page === "final" && (
        <FinalSurprise />
      )}

    </div>
  );
}

export default App;
