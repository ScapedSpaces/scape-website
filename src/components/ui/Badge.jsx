import React from "react";

export function Badge({ children, variant = "neutral" }) {
  const variants = {
    neutral: { background: "var(--grey-800)", color: "var(--scape-white)" },
    accent: { background: "var(--scape-yellow)", color: "var(--scape-black)" },
    outline: { background: "transparent", color: "var(--scape-white)", border: "1px solid var(--grey-500)" },
  };
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        fontFamily: "var(--font-family-body)",
        fontSize: "var(--text-caption-size)",
        fontWeight: 700,
        letterSpacing: "var(--text-label-ls)",
        textTransform: "uppercase",
        padding: "4px 10px",
        borderRadius: "var(--radius-full)",
        ...variants[variant],
      }}
    >
      {children}
    </span>
  );
}
