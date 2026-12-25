
import React, { useState } from "react";

const sisterPhotos = [
  "/images/sister-1.jpg",
  "/images/sister-2.jpg",
  "/images/sister-3.jpg",
];

const brotherPhotos = [
  "/images/brother-1.jpg",
  "/images/brother-2.jpg",
  "/images/brother-3.jpg",
];

function Memories({ onNext }) {
  const [stage, setStage] = useState("sister-name");

  const [sisterName, setSisterName] = useState("");
  const [brotherName, setBrotherName] = useState("");

  const [sisterRevealed, setSisterRevealed] = useState(0);
  const [brotherRevealed, setBrotherRevealed] = useState(0);

  const revealPhoto = (type) => {
    if (type === "sister") {
      setSisterRevealed((previous) => previous + 1);
    } else {
      setBrotherRevealed((previous) => previous + 1);
    }
  };

  const renderPhotoGallery = (photos, revealed, type) => (
    <div className="memory-gallery">

      {photos.map((photo, index) => (
        <div className="polaroid" key={photo}>

          <div className="polaroid-image">

            {index < revealed ? (
              <img
                src={photo}
                alt={`${type} memory ${index + 1}`}
              />
            ) : (
              <div className="photo-hidden">
                <span>♡</span>
                <small>MEMORY {index + 1}</small>
              </div>
            )}

          </div>

          <div className="polaroid-caption">
            {index < revealed
              ? "Beautiful Memory ♡"
              : "A Secret Memory"}
          </div>

          {index === revealed && (
            <button
              className="reveal-photo-button"
              onClick={() => revealPhoto(type)}
            >
              Reveal Photo ✨
            </button>
          )}

          {index < revealed && (
            <div className="revealed-label">
              <span>♥</span> Revealed
            </div>
          )}

        </div>
      ))}

    </div>
  );

  return (
    <main className="memories-page">

      <div className="memories-glow"></div>

      {/* STEP 1: SISTER NAME */}
      {stage === "sister-name" && (
        <section className="memories-card">

          <div className="memories-icon">🌸</div>

          <p className="memories-label">
            LET'S START WITH SOMETHING SPECIAL
          </p>

          <h1>
            What is your
            <br />
            <span>beautiful name?</span>
          </h1>

          <p className="memories-description">
            Before we begin this beautiful journey,
            tell me who is going to explore this little universe.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStage("sister-photos");
            }}
          >

            <input
              className="memory-name-input"
              type="text"
              placeholder="Enter your name..."
              value={sisterName}
              onChange={(e) => setSisterName(e.target.value)}
              required
            />

            <button
              className="memory-next-button"
              type="submit"
            >
              That's Me! ♡
            </button>

          </form>

          <p className="memories-signature">
            A LITTLE WORLD MADE JUST FOR YOU
          </p>

        </section>
      )}

      {/* STEP 2: SISTER PHOTOS */}
      {stage === "sister-photos" && (
        <section className="memories-card gallery-card">

          <div className="memories-icon">📸</div>

          <p className="memories-label">
            A COLLECTION OF BEAUTIFUL MOMENTS
          </p>

          <h1>
            Hello, <span>{sisterName}!</span>
          </h1>

          <p className="memories-description">
            Every picture has a story.
            Let's unlock three beautiful memories of yours.
          </p>

          {renderPhotoGallery(
            sisterPhotos,
            sisterRevealed,
            "sister"
          )}

          <p className="photo-progress">
            {sisterRevealed} / 3 memories revealed
          </p>

          {sisterRevealed === 3 && (
            <button
              className="memory-next-button"
              onClick={() => setStage("brother-name")}
            >
              Continue to Next Surprise ♡
            </button>
          )}

        </section>
      )}

      {/* STEP 3: BROTHER NAME */}
      {stage === "brother-name" && (
        <section className="memories-card">

          <div className="memories-icon">👦🏻</div>

          <p className="memories-label">
            NOW, LET'S TALK ABOUT SOMEONE SPECIAL
          </p>

          <h1>
            Who is your
            <br />
            <span>brother?</span>
          </h1>

          <p className="memories-description">
            Every beautiful story has someone special
            standing beside it. Who is your brother?
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStage("brother-photos");
            }}
          >

            <input
              className="memory-name-input"
              type="text"
              placeholder="Enter your brother's name..."
              value={brotherName}
              onChange={(e) => setBrotherName(e.target.value)}
              required
            />

            <button
              className="memory-next-button"
              type="submit"
            >
              That's My Brother! ♡
            </button>

          </form>

        </section>
      )}

      {/* STEP 4: BROTHER PHOTOS */}
      {stage === "brother-photos" && (
        <section className="memories-card gallery-card">

          <div className="memories-icon">💙</div>

          <p className="memories-label">
            THE BROTHER'S LITTLE WORLD
          </p>

          <h1>
            Hello, <span>{brotherName}!</span>
          </h1>

          <p className="memories-description">
            Behind every special sister,
            there is a brother with endless memories.
            Let's unlock his moments too!
          </p>

          {renderPhotoGallery(
            brotherPhotos,
            brotherRevealed,
            "brother"
          )}

          <p className="photo-progress">
            {brotherRevealed} / 3 memories revealed
          </p>

          {brotherRevealed === 3 && (
            <button
              className="memory-next-button"
              onClick={onNext}
            >
              Enter Birthday Universe ✨
            </button>
          )}

        </section>
      )}

    </main>
  );
}

export default Memories;
