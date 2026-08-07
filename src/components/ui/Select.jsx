import React from "react";

export function Select({ label, options = [], value, onChange, id }) {
  const selectId = id || label?.replace(/\s+/g, "-").toLowerCase();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontFamily: "var(--font-family-body)" }}>
      {label && (
        <label
          htmlFor={selectId}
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
      <select
        id={selectId}
        value={value}
        onChange={onChange}
        style={{
          fontFamily: "var(--font-family-body)",
          fontSize: "var(--text-body-size)",
          padding: "13px 16px",
          borderRadius: "var(--radius-sm)",
          border: "1.5px solid var(--grey-300)",
          background: "var(--scape-white)",
          color: "var(--scape-black)",
          outline: "none",
        }}
      >
        {options.map((opt) => (
          <option key={opt.value ?? opt} value={opt.value ?? opt}>
            {opt.label ?? opt}
          </option>
        ))}
      </select>
    </div>
  );
}
