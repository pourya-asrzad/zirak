export function Logo({ size = 40 }) {
  return (
    <span
      className="inline-grid shrink-0 place-items-center bg-teal"
      style={{ width: size, height: size, borderRadius: size * 0.28 }}
      aria-hidden="true"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-mark.png" alt="" style={{ width: size * 0.66, height: size * 0.66 }} />
    </span>
  );
}
