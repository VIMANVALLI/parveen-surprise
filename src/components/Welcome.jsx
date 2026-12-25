
import React, { useEffect, useState } from "react";

const BIRTHDAY_PIN = "2612";
const BIRTHDAY_DATE = new Date(2026, 11, 26, 0, 0, 0);

function Welcome({ onUnlock }) {
  const [timeLeft, setTimeLeft] = useState({});
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const difference = BIRTHDAY_DATE.getTime() - now.getTime();

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleUnlock = (e) => {
    e.preventDefault();

    if (pin === BIRTHDAY_PIN) {
      setError("");
      onUnlock();
    } else {
      setError("Oops! That's not the right PIN. Try again ❤️");
      setPin("");
    }
  };

  return (
    <main className="welcome-page">

      {/* Background decorations */}
      <div className="background-glow glow-one"></div>
      <div className="background-glow glow-two"></div>

      <div className="stars">
        ✦ <span>✧</span> ✦ <span>✧</span> ✦
      </div>

      <section className="welcome-card">

        <div className="top-label">
          <span>✦</span> A SPECIAL SURPRISE FOR YOU <span>✦</span>
        </div>

        <div className="main-icon">🎀</div>

        <p className="small-heading">
          A LITTLE MAGIC IS WAITING...
        </p>

        <h1>
          A Little Universe
          <br />
          <span>Made Just For You</span>
        </h1>

        <p className="intro-text">
          Every beautiful story deserves a beautiful celebration.
          And today, a special little world is being created just for you.
        </p>

        <div className="divider">
          <span></span> ✨ <span></span>
        </div>

        {/* Birthday countdown */}
        <div className="countdown-section">

          <p className="countdown-title">
            COUNTING DOWN TO YOUR SPECIAL DAY
          </p>

          <div className="countdown">

            {[
              ["Days", timeLeft.days],
              ["Hours", timeLeft.hours],
              ["Minutes", timeLeft.minutes],
              ["Seconds", timeLeft.seconds],
            ].map(([label, value]) => (
              <div className="time-box" key={label}>
                <strong>
                  {String(value ?? 0).padStart(2, "0")}
                </strong>
                <span>{label}</span>
              </div>
            ))}

          </div>

          <p className="birthday-date">
            ♡ 26 DECEMBER 2026 ♡
          </p>

        </div>

        <div className="divider">
          <span></span> 💗 <span></span>
        </div>

        {/* Personal message */}
        <div className="personal-message">

          <p className="message-label">
            A LITTLE MESSAGE FOR YOU
          </p>

          <p className="quote">
            "Some people make the world beautiful just by being in it.
            You are one of them. This little universe is made with
            endless love, just to make your birthday unforgettable."
          </p>

          <p className="signature">
            With love, Your Brother
            <br />
            <span>Viman Valli ♡</span>
          </p>

        </div>

        {/* PIN Lock */}
        <div className="lock-section">

          <div className="lock-icon">🔒</div>

          <h2>A Little Secret Awaits</h2>

          <p>
            Enter your special 4-digit secret PIN
            to unlock the magic.
          </p>

          <form onSubmit={handleUnlock}>

            <input
              type="password"
              inputMode="numeric"
              autoComplete="off"
              maxLength={4}
              value={pin}
              onChange={(e) => {
                setPin(e.target.value.replace(/\D/g, ""));
                setError("");
              }}
              placeholder="• • • •"
              className="pin-input"
              aria-label="Enter four digit PIN"
            />

            {error && (
              <p className="error-message">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="unlock-button"
              disabled={pin.length !== 4}
            >
              Unlock My Surprise <span>♡</span>
            </button>

          </form>

        </div>

        <footer>
          MADE WITH LOVE, JUST FOR YOU ♡
        </footer>

      </section>

      <p className="bottom-text">
        A little world, a million memories, endless love.
      </p>

    </main>
  );
}

export default Welcome;
