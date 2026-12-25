
import React from "react";

function BirthdayUniverse({ onNext }) {
  return (
    <main className="universe-page">

      <div className="universe-stars">✦ ✧ ✦ ✧ ✦</div>

      <section className="universe-card">

        <div className="universe-icon">🌌</div>

        <p className="universe-label">
          YOUR OWN LITTLE WORLD
        </p>

        <h1>
          Welcome to Your
          <br />
          <span>Birthday Universe</span>
        </h1>

        <p className="universe-description">
          You have discovered beautiful memories.
          But wait... the biggest celebration
          is still waiting for you!
        </p>

        <div className="universe-decoration">
          ✨ 🌸 💗 🌙
        </div>

        <h2>A Universe Full of Love</h2>

        <p className="universe-signature">
          CREATED WITH LOVE BY
          <br />
          <span>YOUR BROTHER, VIMAN VALLI ♡</span>
        </p>

        <button
          className="universe-next-button"
          onClick={onNext}
        >
          Continue to Your Cake 🎂
        </button>

      </section>

    </main>
  );
}

export default BirthdayUniverse;
