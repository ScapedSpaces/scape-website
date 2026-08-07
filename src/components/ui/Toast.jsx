import React from "react";

export function Toast({ message, variant = "default", onClose }) {
  const variants = {
    default: { background: "var(--grey-900)", color: "var(--scape-white)" },
    success: { background: "var(--color-success)", color: "var(--scape-white)" },
    danger: { background: "var(--color-danger)", color: "var(--scape-white)" },
  };
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "16px",
        padding: "14px 20px",
        borderRadius: "var(--radius-md)",
        boxShadow: "var(--shadow-md)",
        fontFamily: "var(--font-family-body)",
        fontSize: "var(--text-body-size)",
        ...variants[variant],
      }}
    >
      {message}
      {onClose && (
        <button onClick={onClose} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer", opacity: 0.7 }}>
          ✕
        </button>
      )}
    </div>
  );
}
