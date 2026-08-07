const COMMON = { fill: "none", strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round" };

const ICONS = {
  landscape: (color) => (
    <svg width="32" height="32" viewBox="0 0 32 32" stroke={color} {...COMMON}>
      <path d="M16 28V14" />
      <path d="M16 14C16 8 21 5 26 5C26 10 23 14 16 14Z" />
      <path d="M16 20C16 15 12 12 8 12C8 16 10 20 16 20Z" />
    </svg>
  ),
  hardscape: (color) => (
    <svg width="32" height="32" viewBox="0 0 32 32" stroke={color} {...COMMON}>
      <path d="M9 6H23L26 26H6L9 6Z" />
      <path d="M13.7 6L11.3 26M18.3 6L20.7 26" />
      <path d="M7 21H25" />
    </svg>
  ),
  firescape: (color) => (
    <svg width="32" height="32" viewBox="0 0 32 32" stroke={color} {...COMMON}>
      <path d="M16 2c5 7-2.5 9.5-2.5 16.5a8.5 8.5 0 0 0 17 0c0-4-1.5-6.5-3-8 0 4.5-2.8 6.5-4.5 5 2.3-4.5-1.5-10-7-13.5z" />
    </svg>
  ),
  aquascape: (color) => (
    <svg width="32" height="32" viewBox="0 0 32 32" stroke={color} {...COMMON}>
      <path d="M3 11c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 5-2.5 7.5 0 5 2.5 7.5 0" />
      <path d="M3 18c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 5-2.5 7.5 0 5 2.5 7.5 0" />
      <path d="M3 25c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 5-2.5 7.5 0 5 2.5 7.5 0" />
    </svg>
  ),
  lightscape: (color) => (
    <svg width="32" height="32" viewBox="0 0 32 32" stroke={color} {...COMMON}>
      <circle cx="16" cy="16" r="6" />
      <path d="M16 2v4M16 26v4M2 16h4M26 16h4M6 6l2.8 2.8M23.2 23.2L26 26M6 26l2.8-2.8M23.2 8.8L26 6" />
    </svg>
  ),
};

export function EditorialIcon({ name, color = "currentColor" }) {
  const render = ICONS[name];
  if (!render) return null;
  return render(color);
}
