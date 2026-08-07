import React from "react";

export function Tabs({ tabs = [], active, onChange }) {
  return (
    <div style={{ display: "flex", gap: "var(--space-32)", borderBottom: "1px solid var(--grey-200)", fontFamily: "var(--font-family-body)" }}>
      {tabs.map((tab) => {
        const isActive = tab === active;
        return (
          <button
            key={tab}
            onClick={() => onChange && onChange(tab)}
            style={{
              background: "none",
              border: "none",
              padding: "0 0 14px",
              marginBottom: "-1px",
              fontSize: "var(--text-nav-size)",
              fontWeight: isActive ? 700 : 400,
              color: isActive ? "var(--scape-black)" : "var(--grey-500)",
              borderBottom: isActive ? "2px solid var(--scape-yellow)" : "2px solid transparent",
              cursor: "pointer",
              transition: "color 120ms cubic-bezier(0.4,0,0.2,1)",
            }}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
