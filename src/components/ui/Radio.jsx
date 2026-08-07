import React from "react";

export function Radio({ label, checked, onChange, name, id }) {
  const radioId = id || label?.replace(/\s+/g, "-").toLowerCase();
  return (
    <label
      htmlFor={radioId}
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
          borderRadius: "50%",
          border: checked ? "1.5px solid var(--scape-yellow)" : "1.5px solid var(--grey-400)",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {checked && <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "var(--scape-yellow)" }} />}
      </span>
      <input id={radioId} type="radio" name={name} checked={checked} onChange={onChange} style={{ display: "none" }} />
      {label}
    </label>
  );
}
