import React from "react";

export function Dialog({ open, title, children, onClose, actions }) {
  if (!open) return null;
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(10,10,10,0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--scape-white)",
          borderRadius: "var(--radius-lg)",
          boxShadow: "var(--shadow-lg)",
          padding: "var(--space-32)",
          maxWidth: "480px",
          width: "90%",
          fontFamily: "var(--font-family-body)",
        }}
      >
        {title && (
          <h3 style={{ margin: "0 0 16px", fontSize: "var(--text-h4-size)", fontWeight: 700 }}>{title}</h3>
        )}
        <div style={{ fontSize: "var(--text-body-size)", color: "var(--grey-700)", lineHeight: "var(--text-body-lh)" }}>
          {children}
        </div>
        {actions && <div style={{ display: "flex", gap: "12px", marginTop: "var(--space-32)", justifyContent: "flex-end" }}>{actions}</div>}
      </div>
    </div>
  );
}
