/**
 * Decorative layered blue blobs behind the hero photo.
 * viewBox matches the 440x305 hero visual so shapes scale with the container.
 */
const HeroBlob = () => (
  <svg
    className="absolute inset-0 w-full h-full"
    viewBox="0 0 440 305"
    preserveAspectRatio="none"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="blob-back" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stopColor="#bcd3f7" />
        <stop offset="100%" stopColor="#cfe0fb" />
      </linearGradient>
      <linearGradient id="blob-front" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stopColor="#a4c6f5" />
        <stop offset="100%" stopColor="#b8d2f8" />
      </linearGradient>
    </defs>

    {/* back blob: lighter, top-right */}
    <path
      d="M255 78 C262 46 295 35 326 41 C376 51 409 80 404 111 C399 141 371 156 345 151 C300 141 262 112 255 78 Z"
      fill="url(#blob-back)"
    />

    {/* front blob: tilted rounded shape, runs to the bottom-left corner */}
    <path
      d="M0 305 C0 268 18 200 40 136 C52 96 62 71 102 66 C160 60 232 66 302 70 C347 74 373 106 367 151 C361 196 346 236 336 276 L331 305 Z"
      fill="url(#blob-front)"
      fillOpacity="0.88"
    />
  </svg>
);

export default HeroBlob;
