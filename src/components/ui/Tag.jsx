import React from "react";

export function Tag({ children, selected = false, onClick }) {
  const [hover, setHover] = React.useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        fontFamily: "var(--font-family-body)",
        fontSize: "13px",
        fontWeight: 400,
        padding: "8px 16px",
        borderRadius: "var(--radius-sm)",
        border: selected ? "1.5px solid var(--scape-yellow)" : "1.5px solid var(--grey-300)",
        background: selected ? "var(--scape-yellow)" : hover ? "var(--grey-50)" : "transparent",
        color: selected ? "var(--scape-black)" : "var(--grey-700)",
        cursor: "pointer",
        transition: "all 120ms cubic-bezier(0.4,0,0.2,1)",
      }}
    >
      {children}
    </button>
  );
}
