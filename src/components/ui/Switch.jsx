import React from "react";

export function Switch({ checked, onChange, label, id }) {
  const switchId = id || label?.replace(/\s+/g, "-").toLowerCase();
  return (
    <label
      htmlFor={switchId}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "12px",
        fontFamily: "var(--font-family-body)",
        fontSize: "var(--text-body-size)",
        cursor: "pointer",
      }}
    >
      <span
        style={{
          width: "44px",
          height: "24px",
          borderRadius: "var(--radius-full)",
          background: checked ? "var(--scape-yellow)" : "var(--grey-300)",
          position: "relative",
          transition: "background-color 160ms cubic-bezier(0.4,0,0.2,1)",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            position: "absolute",
            top: "2px",
            left: checked ? "22px" : "2px",
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            background: "var(--scape-white)",
            boxShadow: "var(--shadow-sm)",
            transition: "left 160ms cubic-bezier(0.4,0,0.2,1)",
          }}
        />
      </span>
      <input id={switchId} type="checkbox" checked={checked} onChange={onChange} style={{ display: "none" }} />
      {label}
    </label>
  );
}
