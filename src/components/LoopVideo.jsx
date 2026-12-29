import { useEffect, useRef, useState } from "react";

// A silent looping clip. It loads and plays only while on screen, and can be paused.
export function LoopVideo({ src, poster, label }) {
  const ref = useRef(null);
  const [wanted, setWanted] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const video = ref.current;
    if (!wanted) {
      video.pause();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [wanted, src]);

  return (
    <figure className="scape-video">
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} />
      <button type="button" onClick={() => setWanted((w) => !w)}>
        {wanted ? "Pause" : "Play"}
      </button>
    </figure>
  );
}
