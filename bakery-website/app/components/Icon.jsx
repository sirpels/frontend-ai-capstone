// Small inline icons: social platforms and the "On Screen" address.
// Decorative: the text or link beside each icon carries the meaning, so
// screen readers skip the icon. They take the text colour (currentColor).
const icons = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" />
    </>
  ),
  X: (
    <path
      fill="currentColor"
      d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
    />
  ),
  // A desktop monitor on its stand.
  Monitor: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2.75" y="3.75" width="18.5" height="12.5" rx="2" />
      <path d="M12 16.25v4M8.5 20.25h7" />
    </g>
  ),
};

export default function Icon({ name, size = 20, className = "icon" }) {
  const icon = icons[name];
  if (!icon) return null;
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {icon}
    </svg>
  );
}
