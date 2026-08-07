import React from "react";

export function IconButton({ icon, label, variant = "secondary", size = "md", disabled = false, onClick }) {
  const dims = { sm: 32, md: 40, lg: 48 };
  const d = dims[size];
  const [hover, setHover] = React.useState(false);

  const variants = {
    primary: { background: "var(--scape-yellow)", color: "var(--scape-black)", border: "1.5px solid var(--scape-yellow)" },
    secondary: { background: "transparent", color: "var(--scape-white)", border: "1.5px solid var(--grey-500)" },
    ghost: { background: "transparent", color: "var(--scape-black)", border: "1.5px solid transparent" },
  };
  const hoverBg = { primary: "var(--scape-yellow-hover)", secondary: "var(--grey-800)", ghost: "var(--grey-50)" };

  return (
    <button
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: d,
        height: d,
        borderRadius: "var(--radius-sm)",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.4 : 1,
        transition: "background-color 120ms cubic-bezier(0.4,0,0.2,1)",
        ...variants[variant],
        ...(hover && !disabled ? { background: hoverBg[variant] } : {}),
      }}
    >
      {icon}
    </button>
  );
}
