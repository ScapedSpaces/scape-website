const COMMON = { fill: "none", strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round" };

const ICONS = {
  facebook: (color, size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke={color} {...COMMON}>
      <path d="M15 8.5h-2c-.8 0-1.5.7-1.5 1.5v2h3.5l-.5 3H11.5v7H8.5v-7H6v-3h2.5v-2.3C8.5 6.9 10 5.5 12.5 5.5H15v3z" />
    </svg>
  ),
  instagram: (color, size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke={color} {...COMMON}>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="16.6" cy="7.4" r="0.6" fill={color} stroke="none" />
    </svg>
  ),
  linkedin: (color, size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke={color} {...COMMON}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 10.5V16M8 7.8v.1" />
      <path d="M11.5 16v-3.2c0-1.3 1-2.3 2.3-2.3s2.2 1 2.2 2.3V16" />
    </svg>
  ),
  pinterest: (color, size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke={color} {...COMMON}>
      <circle cx="12" cy="12" r="8" />
      <path d="M10.5 18c.6-2.5 1.2-5.1 1.7-7.3.3-1.4 2.3-1.6 3-.4.4.7.3 1.7.1 2.6-.3 1.4-.6 3.1 1 3.6 2 .6 3.4-2 3.4-4.2 0-2.4-1.9-4.4-4.7-4.4-3.2 0-5.1 2.2-5.1 4.6 0 .8.3 1.3.7 1.8" />
    </svg>
  ),
  whatsapp: (color, size) => (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke={color} {...COMMON}>
      <path d="M6 18.5l.9-3.3a7.5 7.5 0 1 1 2.8 2.8L6 18.5z" />
      <path d="M8.8 9.3c0-.5.4-1 .9-1 .3 0 .5.1.6.3l.6 1.1c.1.2 0 .5-.1.6l-.5.5c.4 1 1.2 1.8 2.2 2.2l.5-.5c.2-.2.4-.2.6-.1l1.1.6c.2.1.3.3.3.6 0 .5-.4.9-.9.9-2.5 0-5.3-2.7-5.3-5.2z" fill={color} strokeWidth="0" />
    </svg>
  ),
};

export function SocialIcon({ name, color = "currentColor", size = 16 }) {
  const render = ICONS[name.toLowerCase()];
  if (!render) return null;
  return render(color, size);
}
