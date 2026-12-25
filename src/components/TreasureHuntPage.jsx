
import React, { useEffect, useState } from "react";

function TreasureHuntPage({ onMemories }) {
  const [stage, setStage] = useState("intro");
  const [count, setCount] = useState(3);

  // Countdown logic
  useEffect(() => {
    if (stage !== "countdown") return;

    if (count === 0) {
      const reveal = setTimeout(() => {
        setStage("reveal");
      }, 500);

      return () => clearTimeout(reveal);
    }

    const timer = setTimeout(() => {
      setCount((previous) => previous - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [stage, count]);

  // Start countdown
  const startCountdown = () => {
    setCount(3);
    setStage("countdown");
  };

  return (
    <main className="th-page">

      <div className="th-glow"></div>

      {/* STAGE 1: TREASURE HUNT INTRO */}
      {stage === "intro" && (
        <section className="th-card">

          <div className="th-icon">🗝️</div>

          <p className="th-label">
            YOUR NEXT ADVENTURE BEGINS
          </p>

          <h1>
            Welcome to the
            <br />
            <span>Treasure Hunt!</span>
          </h1>

          <p className="th-description">
            A little mystery, a little magic and
            something unexpected waiting for you.
          </p>

          <button
            className="explore-button"
            onClick={() => setStage("camera")}
          >
            Explore <span>✦</span>
          </button>

          <p className="th-footer">
            MADE WITH LOVE BY VIMAN VALLI ♡
          </p>

        </section>
      )}

      {/* STAGE 2: SECRET CAMERA */}
      {stage === "camera" && (
        <section className="camera-card">

          <div className="camera-top">
            <span>📷</span>
            <span>SECRET CAMERA</span>
            <span>✦</span>
          </div>

          <h2>Something is waiting...</h2>

          <p>
            Open this little surprise to continue.
          </p>

          {/* Hidden surprise - no monkey image here */}
          <button
            className="camera-preview"
            onClick={startCountdown}
            aria-label="Open birthday surprise"
          >
            <div className="camera-placeholder">
              <span className="camera-big-icon">
                📸
              </span>

              <span>TAP TO OPEN</span>
            </div>
          </button>

          <button
            className="explore-button"
            onClick={startCountdown}
          >
            Open Surprise ♡
          </button>

        </section>
      )}

      {/* STAGE 3: COUNTDOWN */}
      {stage === "countdown" && (
        <section className="countdown-card">

          <p>GET READY FOR A SURPRISE!</p>

          <div className="count-number" key={count}>
            {count === 0 ? "📸" : count}
          </div>

          <h2>
            {count === 0
              ? "SURPRISE!"
              : "Capturing the moment..."}
          </h2>

        </section>
      )}

      {/* STAGE 4: MONKEY PHOTO REVEAL */}
      {stage === "reveal" && (
        <section className="monkey-card">

          <p className="monkey-label">
            ✨ YOUR SPECIAL SURPRISE ✨
          </p>

          <div className="monkey-image-wrapper">

            <img
              src="/images/monkey.jpg"
              alt="Funny monkey surprise"
              className="monkey-image"
            />

            {/* CLICK BUTTON ON MONKEY'S HAND */}
            <button
              className="monkey-hand-button"
              onClick={onMemories}
              title="Click to open memories"
              aria-label="Open memories"
            >
              CLICK
            </button>

          </div>

          <h2>Oops! 😂</h2>

          <p className="wrong-message">
            Sorry! This is the wrong location
            for Explore!
          </p>

          <p className="hand-hint">
            🤫 Look carefully... the monkey is
            holding something for you!
          </p>

          <p className="monkey-footer">
            Find the little CLICK button ❤️
          </p>

        </section>
      )}

    </main>
  );
}

export default TreasureHuntPage;
