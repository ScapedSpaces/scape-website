import React from "react";

const sizePad = {
  sm: "10px 16px",
  md: "13px 22px",
  lg: "16px 28px",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  icon = null,
  onClick,
  type = "button",
}) {
  const base = {
    fontFamily: "var(--font-family-body)",
    fontSize: "var(--text-button-size)",
    fontWeight: "var(--text-button-weight)",
    letterSpacing: "var(--text-button-ls)",
    textTransform: "var(--text-button-transform)",
    lineHeight: "var(--text-button-lh)",
    padding: sizePad[size],
    borderRadius: "var(--radius-sm)",
    border: "1.5px solid transparent",
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.4 : 1,
    transition: "background-color 120ms cubic-bezier(0.4,0,0.2,1), border-color 120ms cubic-bezier(0.4,0,0.2,1), color 120ms cubic-bezier(0.4,0,0.2,1)",
  };

  const variants = {
    primary: {
      background: "var(--scape-yellow)",
      color: "var(--scape-black)",
      borderColor: "var(--scape-yellow)",
    },
    secondary: {
      background: "transparent",
      color: "var(--scape-white)",
      borderColor: "var(--grey-500)",
    },
    dark: {
      background: "var(--scape-black)",
      color: "var(--scape-white)",
      borderColor: "var(--scape-black)",
    },
    ghost: {
      background: "transparent",
      color: "var(--scape-black)",
      borderColor: "transparent",
    },
  };

  const [hover, setHover] = React.useState(false);
  const hoverStyles = {
    primary: { background: "var(--scape-yellow-hover)", borderColor: "var(--scape-yellow-hover)" },
    secondary: { background: "var(--grey-800)", borderColor: "var(--grey-300)" },
    dark: { background: "var(--grey-800)" },
    ghost: { background: "var(--grey-50)" },
  };

  const style = {
    ...base,
    ...variants[variant],
    ...(hover && !disabled ? hoverStyles[variant] : {}),
  };

  return (
    <button
      type={type}
      style={style}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {icon}
      {children}
    </button>
  );
}
