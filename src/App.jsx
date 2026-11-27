import React, { useEffect, useRef, useState } from "react";
import "./index.css";

const CONFIG = {
  girlfriendName: "My Love",
  yourName: "Your Favourite Person",
  passkey: "2022",
  relationshipStartDate: "2022-06-14",
  birthdayMessage: "Happy Birthday, My Love!",

  memories: [
    {
      image: "/photos/memory1.webp",
      caption: "The day our story began."
    },
    {
      image: "/photos/memory2.webp",
      caption: "One of my favourite memories."
    },
    {
      image: "/photos/memory3.webp",
      caption: "Every moment with you."
    },
    {
      image: "/photos/memory4.webp",
      caption: "Forever my favourite person."
    },
    {
      image: "/photos/memory4.webp",
      caption: "Forever my favourite person."
    },
    {
      image: "/photos/memory8.webp",
      caption: "Forever my favourite person."
    },
    {
      image: "/photos/memory6.webp",
      caption: "Forever my favourite person."
    },
  ],

  letter: `My Dearest Love,

Happy Birthday to the most beautiful person in my world.

I don't know how to put everything I feel into words, but I want you to know how special you are to me.

Every little moment with you becomes a memory I want to keep forever. Your smile, your laughter, your presence — everything about you makes my world a little brighter.

Thank you for being part of my life. I hope this birthday brings you as much happiness as you bring into mine.

I wish I could give you the entire world, but for now, I am giving you this little corner of it, made just for you.

May we create a million more memories together.

I love you, always.

Forever yours,
Your Favourite Person`
};

function getDuration(startDate) {
  const start = new Date(startDate + "T00:00:00");
  const now = new Date();

  if (start > now) return { years: 0, months: 0, days: 0 };

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();

  if (days < 0) {
    months--;
    days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  return { years, months, days };
}

function App() {
  const [stage, setStage] = useState("locked");
  const [passkey, setPasskey] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [error, setError] = useState("");
  const [letterOpen, setLetterOpen] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [confetti, setConfetti] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [activeMemory, setActiveMemory] = useState(0);

  const audioRef = useRef(null);

  const [duration, setDuration] = useState({
    years: 0,
    months: 0,
    days: 0
  });

  // Relationship counter animation
  useEffect(() => {
    const target = getDuration(CONFIG.relationshipStartDate);
    const start = Date.now();
    const animationDuration = 1600;

    const timer = setInterval(() => {
      const progress = Math.min(
        (Date.now() - start) / animationDuration,
        1
      );

      const ease = 1 - Math.pow(1 - progress, 3);

      setDuration({
        years: Math.floor(target.years * ease),
        months: Math.floor(target.months * ease),
        days: Math.floor(target.days * ease)
      });

      if (progress >= 1) {
        setDuration(target);
        clearInterval(timer);
      }
    }, 25);

    return () => clearInterval(timer);
  }, [stage]);

  // Update relationship duration
  useEffect(() => {
    const timer = setInterval(() => {
      if (stage !== "locked" && stage !== "loading") {
        setDuration(getDuration(CONFIG.relationshipStartDate));
      }
    }, 60000);

    return () => clearInterval(timer);
  }, [stage]);

  // Loading screen
  useEffect(() => {
    if (stage !== "loading") return;

    const timer = setTimeout(() => setStage("home"), 2800);
    return () => clearTimeout(timer);
  }, [stage]);

  // Love letter typing animation
  useEffect(() => {
    if (!letterOpen) return;

    let index = 0;

    const timer = setInterval(() => {
      index++;
      setTypedText(CONFIG.letter.slice(0, index));

      if (index >= CONFIG.letter.length) {
        clearInterval(timer);
      }
    }, 32);

    return () => clearInterval(timer);
  }, [letterOpen]);

  // Unlock application
  const unlock = () => {
    if (passkey === CONFIG.passkey) {
      setError("");
      setStage("loading");
    } else {
      setError("That isn't quite right. Try again, darling.");
      setPasskey("");
    }
  };

  // Open love letter
  const openLetter = () => {
    setLetterOpen(true);
    setConfetti(true);
    setTimeout(() => setConfetti(false), 5500);
  };

  // Background music
  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (musicPlaying) {
      audio.pause();
      setMusicPlaying(false);
    } else {
      try {
        await audio.play();
        setMusicPlaying(true);
      } catch {
        setMusicPlaying(false);
        alert("Add your music file at public/audio/romantic.mp3 first.");
      }
    }
  };

  // Select gallery image
  const selectMemory = (index) => {
    setActiveMemory(index);
  };

  return (
    <div className="app">
      <audio ref={audioRef} src="/audio/romantic.mp3" loop />

      {confetti &&
        Array.from({ length: 90 }).map((_, i) => (
          <div
            key={i}
            className="confetti"
            style={{
              left: `${Math.random() * 100}%`,
              background: ["#c5a16c", "#ead9c3", "#641d32", "#a77b50"][i % 4],
              animationDuration: `${2 + Math.random() * 4}s`,
              animationDelay: `${Math.random() * 2}s`,
              borderRadius: i % 2 ? "50%" : "2px"
            }}
          />
        ))}

      {/* LOCK SCREEN */}
      {stage === "locked" && (
        <div className="screen">
          <div className="lock-ornament">✦</div>

          <button
            className="profile"
            onClick={() => setShowHint(!showHint)}
            aria-label="Reveal passkey hint"
          >
            ♛
          </button>

          <div className="eyebrow">A private invitation</div>
          <h1 className="main-heading">The After Hours</h1>

          <div className="gold-line" />

          <p className="subtitle">
            A little world made just for you.
            <br />
            Some beautiful things are worth unlocking.
          </p>

          <form
            className="unlock-form"
            onSubmit={(e) => {
              e.preventDefault();
              unlock();
            }}
          >
            <label className="input-label">ENTER OUR SECRET CODE</label>

            <div className="dots">
              <input
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={passkey}
                autoComplete="off"
                placeholder="••••"
                onChange={(e) =>
                  setPasskey(e.target.value.replace(/\D/g, "").slice(0, 4))
                }
                aria-label="Enter four-digit passkey"
                autoFocus
              />
            </div>

            {error && <p className="error">{error}</p>}

            <button className="primary-btn" type="submit">
              Enter Our World <span>↗</span>
            </button>
          </form>

          <button
            className="hint"
            onClick={() => setShowHint(!showHint)}
          >
            {showHint
              ? `Your secret code is ${CONFIG.passkey}`
              : "A little clue awaits above"}
          </button>

          <div className="bottom-mark">EST. WITH LOVE · FOREVER</div>
        </div>
      )}

      {/* LOADING SCREEN */}
      {stage === "loading" && (
        <div className="screen loading-screen">
          <div className="loading-orbit">
            <span>✦</span>
            <span>♡</span>
            <span>✧</span>
          </div>

          <div className="loading-symbol">♛</div>
          <div className="eyebrow">Just for you</div>
          <h1 className="loading-text">Tonight is yours.</h1>

          <p className="subtitle">
            Preparing your little world of beautiful memories...
          </p>

          <div className="loading-bar"><span /></div>
        </div>
      )}

      {/* HOME SCREEN */}
      {stage === "home" && (
        <main className="home">

          {/* HERO */}
          <header className="hero">
            <div className="hero-symbol">✦</div>
            <div className="eyebrow">A celebration of you</div>

            <h1>{CONFIG.birthdayMessage}</h1>

            <div className="gold-line" />

            <p>
              To {CONFIG.girlfriendName},
              <br />
              Tonight, the world is all about you.
              <br />
              And honestly, it always has been.
            </p>

            <div className="hero-bottom">
              ♡ &nbsp; WITH LOVE, ALWAYS &nbsp; ♡
            </div>
          </header>

          {/* RELATIONSHIP COUNTER */}
          <section className="section">
            <div className="eyebrow">Chapter one · Our story</div>
            <h2>Time, Well Spent.</h2>

            <p className="section-desc">
              Every day with you is my favourite kind of forever.
            </p>

            <div className="counter-card">
              <div className="counter-grid">
                <div>
                  <div className="counter-number">
                    {String(duration.years).padStart(2, "0")}
                  </div>
                  <div className="counter-label">YEARS</div>
                </div>

                <div>
                  <div className="counter-number">
                    {String(duration.months).padStart(2, "0")}
                  </div>
                  <div className="counter-label">MONTHS</div>
                </div>

                <div>
                  <div className="counter-number">
                    {String(duration.days).padStart(2, "0")}
                  </div>
                  <div className="counter-label">DAYS</div>
                </div>
              </div>

              <div className="counter-footer">
                And still choosing you. Every single day.
              </div>
            </div>
          </section>

          {/* INTERACTIVE PHOTO GALLERY */}
          <section className="section">
            <div className="eyebrow">Chapter two · The archive</div>
            <h2>Moments Worth Keeping.</h2>

            <p className="section-desc">
              A few scenes from my favourite love story.
            </p>

            <div className="gallery">
              {[-1, 0, 1].map((offset) => {
                const total = CONFIG.memories.length;

                const index =
                  (activeMemory + offset + total) % total;

                const memory = CONFIG.memories[index];

                return (
                  <div
                    key={index}
                    className={`memory ${
                      offset === 0
                        ? "memory-center"
                        : "memory-side"
                    }`}
                    onClick={() => selectMemory(index)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select memory ${index + 1}`}
                    aria-pressed={offset === 0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        selectMemory(index);
                      }
                    }}
                  >
                    <div className="memory-photo">
                      <img
                        src={memory.image}
                        alt={memory.caption}
                        loading="lazy"
                      />

                      <span className="photo-number">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="memory-caption">
                      {memory.caption}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="gallery-hint">
              ✦ &nbsp; TAP A PHOTO TO BRING IT FORWARD &nbsp; ✦
            </div>
          </section>

          {/* LOVE LETTER */}
          <section className="section">
            <div className="eyebrow">
              Chapter three · A little confession
            </div>

            <h2>Words I Owe You.</h2>

            <p className="section-desc">
              Some feelings deserve more than a simple message.
            </p>

            <div className="letter-card">
              <div className="letter-top">
                A LETTER, SEALED WITH LOVE
              </div>

              <div className="letter-seal">♡</div>

              <h3>To My Favourite Person.</h3>

              {!letterOpen ? (
                <>
                  <p className="letter-content">
                    Behind this little seal are words from my heart.
                    No rush. This moment is yours.
                  </p>

                  <button
                    className="primary-btn letter-btn"
                    onClick={openLetter}
                  >
                    Unseal This Letter <span>✦</span>
                  </button>
                </>
              ) : (
                <>
                  <p className="letter-content">
                    {typedText}

                    {typedText.length < CONFIG.letter.length && (
                      <span className="typing-cursor">|</span>
                    )}
                  </p>

                  {typedText.length === CONFIG.letter.length && (
                    <div className="signature">
                      With all my love,
                      <br />
                      {CONFIG.yourName} ♡
                    </div>
                  )}
                </>
              )}
            </div>
          </section>

{/* SECOND PAGE BUTTON */}
<div className="next-page-container">
  <a
    href="/second page/index.html"
    className="primary-btn next-page-btn"
  >
    Discover More <span>↗</span>
  </a>
</div>

          {/* FOOTER */}
          <footer className="footer">
            <div className="footer-symbol">✦</div>

            MADE FOR YOU. MADE WITH LOVE.
            <br />
            Forever isn't long enough.
            <br />

            <span>© ANNIVERSARY APP</span>
          </footer>

          {/* MUSIC BUTTON */}
          <button
            className="music-toggle"
            onClick={toggleMusic}
            aria-label={musicPlaying ? "Pause music" : "Play music"}
          >
            <span>{musicPlaying ? "Ⅱ" : "♫"}</span>
            <small>{musicPlaying ? "PAUSE" : "MUSIC"}</small>
          </button>

        </main>
      )}
    </div>
  );
}

export default App;