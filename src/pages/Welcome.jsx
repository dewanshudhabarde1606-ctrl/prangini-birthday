
import { useRef, useState } from "react";
import "./../styles/Welcome.css";

import trainVideo from "../assets/videos/train-arrival.mp4";
import announcementAudio from "../assets/audio/announcement.mp3";

function Welcome() {
  const [started, setStarted] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);

  const videoRef = useRef(null);
  const announcementRef = useRef(null);

  const beginJourney = async () => {
    setStarted(true);

    // Start train video with its original sound
    if (videoRef.current) {
      videoRef.current.volume = 0.55;

      try {
        await videoRef.current.play();
      } catch (error) {
        console.error("Train video playback failed:", error);
      }
    }

    // Start railway announcement voice
    if (announcementRef.current) {
      announcementRef.current.volume = 1;

      try {
        await announcementRef.current.play();
      } catch (error) {
        console.error("Announcement playback failed:", error);
      }
    }
  };

  return (
    <main className="welcome-page">

      {/* INTRO SCREEN */}
      {!started && (
        <section className="intro-screen">
          <div className="intro-particles"></div>

          <div className="intro-content">
            <p className="eyebrow">
              A LITTLE SURPRISE FOR SOMEONE SPECIAL
            </p>

            <h1>Hey, !</h1>

            <h2>
              Some Moments Deserve
              <br />
              To Be Beautiful...
            </h2>

            <p className="intro-description">
              A little journey, a few surprises and lots of reasons to smile.
            </p>

            <button
              className="begin-button"
              onClick={beginJourney}
            >
              LET'S BEGIN <span>→</span>
            </button>

            <p className="intro-footer">
              Thoughtfully created for you ♡
            </p>
          </div>
        </section>
      )}

      {/* TRAIN SCENE */}
      <section
        className="train-scene"
        style={{ display: started ? "block" : "none" }}
      >
        <video
          ref={videoRef}
          className="train-video"
          src={trainVideo}
          autoPlay={false}
          muted={false}
          playsInline
          preload="auto"
          onEnded={() => setVideoEnded(true)}
        />

        <audio
          ref={announcementRef}
          src={announcementAudio}
          preload="auto"
        />

       

        {videoEnded && (
          <div className="welcome-overlay">
            <p>YOUR SPECIAL JOURNEY BEGINS HERE</p>

            <h1>Welcome Aboard,</h1>

            <h2>Miss Beautiful!</h2>

            <p className="guest-name">
              Love ♡
            </p>

            <button
              className="begin-button"
              onClick={() => {
                alert("Next scene coming soon!");
              }}
            >
              LET'S BEGIN OUR JOURNEY →
            </button>
          </div>
        )}
      </section>

    </main>
  );
}

export default Welcome;
