
import React, { useState, useRef, useEffect } from "react";

const videos = [
  {
    src: "/videos/birthday-1.mp4",
    name: "Rameeja",
    title: "Birthday Wishes ❤️",
    description: "With lots of love, Rameeja."
  },
  {
    src: "/videos/birthday-2.mp4",
    name: "Viman Valli",
    title: "Birthday Wishes 💗",
    description: "With lots of love, Viman Valli."
  },
  {
    src: "/videos/birthday-5.mp4",
    name: "N. R. Moula",
    title: "Birthday Wishes 💕",
    description: "With lots of love, N. R. Moula."
  },
  {
    src: "/videos/birthday-3.mp4",
    name: "Supriya",
    title: "Birthday Wishes ✨",
    description: "With lots of love, Supriya."
  },
  {
    src: "/videos/birthday-6.mp4",
    name: "Anusha",
    title: "Birthday Wishes ✨",
    description: "With lots of love, Anusha."
  },
  {
    src: "/videos/birthday-4.mp4",
    name: "Surekha",
    title: "Birthday Wishes 🎀",
    description: "With lots of love, Surekha."
  }
  
];

function FinalSurprise() {
  const [started, setStarted] = useState(false);
  const [videoIndex, setVideoIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const videoRef = useRef(null);

  const currentVideo = videos[videoIndex];

  const togglePlayPause = async () => {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
      } catch (error) {
        console.log("Video playback failed:", error);
      }
    } else {
      video.pause();
    }
  };

  const nextVideo = () => {
    if (videoIndex < videos.length - 1) {
      setVideoIndex((previous) => previous + 1);
      setIsPlaying(false);
    } else {
      setFinished(true);
      setIsPlaying(false);
    }
  };

  const previousVideo = () => {
    if (videoIndex > 0) {
      setVideoIndex((previous) => previous - 1);
      setIsPlaying(false);
    }
  };

  // Reset playback state whenever a new video is selected.
  useEffect(() => {
    setIsPlaying(false);
  }, [videoIndex]);

  return (
    <main className="final-surprise-page">

      <div className="final-surprise-glow"></div>

      <section className="final-surprise-card">

        {!started ? (
          <>
            <div className="final-surprise-icon">🎁</div>

            <p className="final-surprise-label">
              THE MOMENT YOU HAVE BEEN WAITING FOR
            </p>

            <h1>
              One Last
              <br />
              <span>Surprise! ❤️</span>
            </h1>

            <p className="final-surprise-text">
              Five little videos, lots of love
              and some beautiful wishes are waiting
              just for you.
            </p>

            <button
              className="start-surprise-button"
              onClick={() => setStarted(true)}
            >
              Start Your Final Surprise ✨
            </button>
          </>

        ) : !finished ? (
          <>
            <div className="final-surprise-icon">💌</div>

            <p className="final-surprise-label">
              A SPECIAL MESSAGE FOR YOU
            </p>

            <h1>
              Birthday Wishes
              <br />
              <span>From {currentVideo.name} ❤️</span>
            </h1>

            <div className="video-section">

              <p className="video-section-label">
                ✨ YOUR BIRTHDAY VIDEO COLLECTION ✨
              </p>

              <h2>{currentVideo.title}</h2>

              <p className="video-description">
                {currentVideo.description}
              </p>

              <div className="birthday-video-frame">
                <video
                  ref={videoRef}
                  key={currentVideo.src}
                  src={currentVideo.src}
                  controls
                  playsInline
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => {
                    setIsPlaying(false);
                    nextVideo();
                  }}
                >
                  Your browser does not support video playback.
                </video>
              </div>

              {/* Separate Play / Pause Button */}
              <button
                className="video-play-pause-button"
                onClick={togglePlayPause}
              >
                {isPlaying ? "⏸ Pause Video" : "▶ Play Video"}
              </button>

              <div className="video-progress">
                {videos.map((video, index) => (
                  <span
                    key={video.src}
                    className={
                      index === videoIndex
                        ? "video-dot active"
                        : index < videoIndex
                        ? "video-dot completed"
                        : "video-dot"
                    }
                  />
                ))}
              </div>

              <p className="video-count">
                VIDEO {videoIndex + 1} OF {videos.length}
              </p>

              <div className="video-navigation">

                <button
                  className="video-prev-button"
                  onClick={previousVideo}
                  disabled={videoIndex === 0}
                >
                  ← Previous
                </button>

                <button
                  className="video-next-button"
                  onClick={nextVideo}
                >
                  {videoIndex === videos.length - 1
                    ? "Finish Videos ♡"
                    : "Next Video →"}
                </button>

              </div>
            </div>
          </>

        ) : (
          <div className="final-video-message">

            <div className="final-surprise-icon">🎉</div>

            <p className="final-surprise-label">
              ALL FIVE VIDEOS COMPLETED
            </p>

            <h1>
              That's All,
              <br />
              <span>With Love! 💗</span>
            </h1>

            <p className="final-surprise-text">
              Every video carried a little love,
              every wish carried a little happiness.
              We hope your birthday is as special as you are.
            </p>

            <div className="final-surprise-decoration">
              🎀 ✨ 💗 ✨ 🎀
            </div>

            <h2>Happy Birthday! ❤️</h2>

            <p className="final-surprise-signature">
              FOREVER YOUR BROTHER
              <br />
              <span>VIMAN VALLI ♡</span>
            </p>

          </div>
        )}

      </section>
    </main>
  );
}

export default FinalSurprise;
