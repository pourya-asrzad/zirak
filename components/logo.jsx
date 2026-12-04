export function Logo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="18" fill="#0F3D3E" />
      <circle cx="29" cy="29" r="15" fill="none" stroke="#F6F8F7" strokeWidth="5" />
      <path d="M40 40 L52 52" stroke="#F2B705" strokeWidth="6" strokeLinecap="round" />
      <path d="M21 33 L27 26 L31 30 L38 21" fill="none" stroke="#F2B705" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
