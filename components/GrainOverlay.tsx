const GRAIN_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
  <filter id="n">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
    <feColorMatrix type="saturate" values="0" />
  </filter>
  <rect width="100%" height="100%" filter="url(#n)" />
</svg>
`.trim());

export default function GrainOverlay() {
  return (
    <div
      className="grain-overlay pointer-events-none fixed inset-0 z-[1]"
      style={{ backgroundImage: `url("data:image/svg+xml,${GRAIN_SVG}")` }}
      aria-hidden="true"
    />
  );
}
