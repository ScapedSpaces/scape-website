import { useEffect, useRef, useState } from "react";

// A silent looping clip. It loads and plays only while on screen, and can be paused.
export function LoopVideo({ src, poster, label }) {
  const ref = useRef(null);
  const [wanted, setWanted] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!wanted) {
      video.pause();
      return;
    }
    // Phones only autoplay a video that is muted and inline.
    video.muted = true;
    video.defaultMuted = true;
    let visible = false;
    const play = () => {
      if (visible) video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) play();
        else video.pause();
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    // If the phone holds autoplay back (iPhone Low Power Mode, data saver), start on the first touch.
    document.addEventListener("touchend", play, { passive: true });
    return () => {
      observer.disconnect();
      document.removeEventListener("touchend", play);
    };
  }, [wanted, src]);

  function toggle() {
    const video = ref.current;
    if (playing) {
      setWanted(false);
      video.pause();
    } else {
      setWanted(true);
      video.muted = true;
      video.play().catch(() => {});
    }
  }

  return (
    <figure className="scape-video">
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" onClick={toggle}>
        {playing ? "Pause" : "Play"}
      </button>
    </figure>
  );
}
