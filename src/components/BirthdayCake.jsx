
import React, { useEffect, useState } from "react";

const birthdayPhotos = [
  {
    image: "/images/birthday-1.jpg",
    title: "A Memory to Treasure ❤️",
    message:
      "The sweetest moment is feeding happiness to you. Love you, sister!"
  },
  {
    image: "/images/birthday-2.jpg",
    title: "Together, Always! 💗",
    message:
      "No matter how many birthdays pass, you will always be my special sister."
  },
  {
    image: "/images/birthday-5.jpg",
    title: "A Surprise Memory! ✨",
    message:
      "Every moment with you becomes a beautiful memory. Keep smiling, sister!"
  },
  {
    image: "/images/birthday-3.jpg",
    title: "Another Beautiful Memory! 🌸",
    message:
      "May your life always be filled with happiness, laughter and love!"
  },
  {
    image: "/images/birthday-4.jpg",
    title: "Forever Special! 🎀",
    message:
      "More memories, more laughter and endless happiness. Love you always!"
  }
];

const ordinalNames = [
  "First",
  "Second",
  "Third",
  "Fourth",
  "Fifth"
];

function BirthdayCake({ onFinalSurprise }) {
  const [stage, setStage] = useState("cake");
  const [photoIndex, setPhotoIndex] = useState(0);

  // Automatically reveal photo after cutting animation
  useEffect(() => {
    if (stage === "cutting") {
      const timer = setTimeout(() => {
        setStage("photo");
      }, 1800);

      return () => clearTimeout(timer);
    }
  }, [stage]);

  // First cake cut
  const handleCutCake = () => {
    setPhotoIndex(0);
    setStage("cutting");
  };

  // Reveal the next birthday photo
  const handleCutAgain = () => {
    if (photoIndex < birthdayPhotos.length - 1) {
      setPhotoIndex((previous) => previous + 1);
      setStage("cutting");
    }
  };

  const currentPhoto = birthdayPhotos[photoIndex];

  return (
    <main className="birthday-cake-page">

      <div className="cake-background-glow"></div>

      <section className="birthday-cake-card">

        {/* INITIAL CAKE */}
        {stage === "cake" && (
          <>
            <p className="cake-label">
              THE BIG CELEBRATION
            </p>

            <h1>
              Let's Cut the
              <br />
              <span>Birthday Cake!</span>
            </h1>

            <p className="cake-description">
              A little sweetness, a lot of love
              and memories waiting to unfold.
            </p>

            <div className="cake-container">

              <div className="cake-candles">
                <div className="candle">
                  <span className="flame"></span>
                </div>

                <div className="candle">
                  <span className="flame"></span>
                </div>

                <div className="candle">
                  <span className="flame"></span>
                </div>
              </div>

              <div className="cake-top">
                <span>♡</span>
              </div>

              <div className="cake-layer cake-layer-top"></div>
              <div className="cake-layer cake-layer-bottom"></div>

              <div className="cake-plate"></div>

            </div>

            <p className="cake-wish">
              Make a wish before cutting! ✨
            </p>

            <button
              className="cake-cut-button"
              onClick={handleCutCake}
            >
              🔪 Cut the Cake
            </button>
          </>
        )}

        {/* CUTTING ANIMATION */}
        {stage === "cutting" && (
          <div className="cake-cutting-stage">

            <p className="cake-label">
              {photoIndex === 0
                ? "A SWEET MOMENT IS COMING..."
                : "ONE MORE SLICE OF LOVE"}
            </p>

            <h1>
              Cutting the
              <br />
              <span>
                {ordinalNames[photoIndex]} Slice! 🎂
              </span>
            </h1>

            <div className="cutting-scene">

              <div className="mini-cake">
                🎂
              </div>

              <div className="cutting-knife">
                🔪
              </div>

            </div>

            <p className="cake-description">
              Preparing a beautiful surprise just for you...
            </p>

          </div>
        )}

        {/* BIRTHDAY PHOTO REVEAL */}
        {stage === "photo" && (
          <div className="cake-photo-reveal">

            <p className="cake-label">
              {ordinalNames[photoIndex].toUpperCase()} SLICE OF HAPPINESS
            </p>

            <h1>
              {photoIndex === 0 ? (
                <>
                  A Sweet
                  <br />
                  <span>Memory! ❤️</span>
                </>
              ) : (
                <>
                  Another
                  <br />
                  <span>Beautiful Memory! 💗</span>
                </>
              )}
            </h1>

            <div className="birthday-photo-frame">
              <img
                src={currentPhoto.image}
                alt={`Birthday memory ${photoIndex + 1}`}
              />
            </div>

            <h2>{currentPhoto.title}</h2>

            <p className="cake-description">
              {currentPhoto.message}
            </p>

            {/* NEXT CUT OR FINAL SURPRISE */}
            {photoIndex < birthdayPhotos.length - 1 ? (
              <button
                className="cake-cut-button"
                onClick={handleCutAgain}
              >
                🔪 Cut Again
              </button>
            ) : (
              <button
                className="final-surprise-button"
                onClick={onFinalSurprise}
              >
                You Have Been Waiting for the
                <br />
                Last Surprise! ✨
              </button>
            )}

          </div>
        )}

      </section>

    </main>
  );
}

export default BirthdayCake;
