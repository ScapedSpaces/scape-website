import React from "react";

export function Input({ label, placeholder, value, onChange, type = "text", error, disabled = false, id }) {
  const [focus, setFocus] = React.useState(false);
  const inputId = id || label?.replace(/\s+/g, "-").toLowerCase();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontFamily: "var(--font-family-body)" }}>
      {label && (
        <label
          htmlFor={inputId}
          style={{
            fontSize: "var(--text-label-size)",
            fontWeight: "var(--text-label-weight)",
            letterSpacing: "var(--text-label-ls)",
            textTransform: "var(--text-label-transform)",
            color: "var(--grey-600)",
          }}
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        onChange={onChange}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          fontFamily: "var(--font-family-body)",
          fontSize: "var(--text-body-size)",
          padding: "13px 16px",
          borderRadius: "var(--radius-sm)",
          border: error
            ? "1.5px solid var(--color-danger)"
            : focus
            ? "1.5px solid var(--scape-yellow)"
            : "1.5px solid var(--grey-300)",
          outline: "none",
          background: disabled ? "var(--grey-50)" : "var(--scape-white)",
          color: "var(--scape-black)",
          transition: "border-color 120ms cubic-bezier(0.4,0,0.2,1)",
        }}
      />
      {error && (
        <span style={{ fontSize: "12px", color: "var(--color-danger)" }}>{error}</span>
      )}
    </div>
  );
}
