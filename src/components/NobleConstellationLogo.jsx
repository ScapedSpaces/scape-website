const SIZES = {
  sm: { star: 16, title: 12, tagline: 8 },
  md: { star: 28, title: 16, tagline: 9 },
  lg: { star: 40, title: 22, tagline: 11 },
};

export function NobleConstellationLogo({ size = "sm", showTagline = false, color = "var(--scape-yellow)" }) {
  const s = SIZES[size];

  return (
    <a
      href="https://www.nobleconstellation.com"
      target="_blank"
      rel="noopener noreferrer"
      style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: s.star * 0.28 }}
    >
      <svg width={s.star} height={s.star} viewBox="0 0 40 40" fill="none">
        <path
          d="M20 2 L20 38 M2 20 L38 20"
          stroke={color}
          strokeWidth="0.75"
          strokeLinecap="round"
        />
        <path
          d="M20 8 C20.5 15 25 19.5 32 20 C25 20.5 20.5 25 20 32 C19.5 25 15 20.5 8 20 C15 19.5 19.5 15 20 8 Z"
          fill={color}
        />
      </svg>
      <span
        style={{
          fontFamily: "var(--font-family-editorial-sans)",
          color: "var(--warm-white)",
          fontSize: s.title,
          letterSpacing: "0.16em",
          textAlign: "center",
          lineHeight: 1.5,
        }}
      >
        NOBLE
        <br />
        CONSTELLATION
      </span>
      {showTagline && (
        <span
          style={{
            fontFamily: "var(--font-family-editorial-sans)",
            color: "rgba(248,247,244,0.5)",
            fontSize: s.tagline,
            letterSpacing: "0.14em",
          }}
        >
          PRIVATE VENTURE FACTORY
        </span>
      )}
    </a>
  );
}
