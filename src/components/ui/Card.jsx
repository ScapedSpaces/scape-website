import React from "react";

export function Card({ children, padded = true, elevated = false }) {
  return (
    <div
      style={{
        background: "var(--scape-white)",
        border: elevated ? "none" : "1px solid var(--grey-200)",
        boxShadow: elevated ? "var(--shadow-md)" : "none",
        borderRadius: "var(--radius-md)",
        padding: padded ? "var(--card-padding)" : 0,
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
}
