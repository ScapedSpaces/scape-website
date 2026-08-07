import React from "react";

export function Checkbox({ label, checked, onChange, id }) {
  const checkId = id || label?.replace(/\s+/g, "-").toLowerCase();
  return (
    <label
      htmlFor={checkId}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        fontFamily: "var(--font-family-body)",
        fontSize: "var(--text-body-size)",
        color: "var(--scape-black)",
        cursor: "pointer",
      }}
    >
      <span
        style={{
          width: "20px",
          height: "20px",
          borderRadius: "var(--radius-sm)",
          border: checked ? "1.5px solid var(--scape-yellow)" : "1.5px solid var(--grey-400)",
          background: checked ? "var(--scape-yellow)" : "transparent",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          transition: "all 120ms cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        {checked && (
          <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
            <path d="M1 5L4.5 8.5L11 1.5" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <input id={checkId} type="checkbox" checked={checked} onChange={onChange} style={{ display: "none" }} />
      {label}
    </label>
  );
}
