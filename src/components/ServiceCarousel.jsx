import { useEffect, useRef, useState } from "react";

export function ServiceCarousel({ images, alt, height = "clamp(320px, 90vw, 560px)", autoplayMs = 4500 }) {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  function scrollToIndex(i) {
    const track = trackRef.current;
    if (!track) return;
    const clamped = (i + images.length) % images.length;
    track.scrollTo({ left: clamped * track.clientWidth, behavior: "smooth" });
    setActive(clamped);
  }

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;
    const i = Math.round(track.scrollLeft / track.clientWidth);
    setActive(i);
  }

  useEffect(() => {
    if (images.length <= 1) return;
    const id = setInterval(() => {
      const track = trackRef.current;
      if (!track) return;
      const next = (Math.round(track.scrollLeft / track.clientWidth) + 1) % images.length;
      track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
      setActive(next);
    }, autoplayMs);
    return () => clearInterval(id);
  }, [images.length, autoplayMs]);

  return (
    <div style={{ position: "relative" }}>
      <div
        ref={trackRef}
        onScroll={handleScroll}
        style={{
          display: "flex",
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          scrollbarWidth: "none",
        }}
      >
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`${alt} ${i + 1}`}
            style={{
              flex: "0 0 100%",
              width: "100%",
              height,
              objectFit: "cover",
              scrollSnapAlign: "start",
            }}
          />
        ))}
      </div>

      {images.length > 1 && (
        <div
          style={{
            position: "absolute",
            bottom: "24px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: "8px",
          }}
        >
          {images.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to photo ${i + 1}`}
              onClick={() => scrollToIndex(i)}
              style={{
                width: 6,
                height: 6,
                padding: 0,
                borderRadius: "50%",
                border: "none",
                background: i === active ? "var(--scape-yellow)" : "rgba(255,255,255,0.5)",
                cursor: "pointer",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
