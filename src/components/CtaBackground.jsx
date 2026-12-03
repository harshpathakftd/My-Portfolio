/**
 * Decorative blue gradient + soft wave shapes for the call-to-action banner.
 * Stretches to fill its (relatively positioned) parent.
 */
const CtaBackground = () => (
  <svg
    className="absolute inset-0 w-full h-full"
    viewBox="0 0 1000 130"
    preserveAspectRatio="none"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="cta-base" x1="0" y1="0" x2="1" y2="0.35">
        <stop offset="0" stopColor="#0a58d6" />
        <stop offset="0.55" stopColor="#0b63e0" />
        <stop offset="1" stopColor="#1170ee" />
      </linearGradient>
      <linearGradient id="cta-wave-top" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
        <stop offset="1" stopColor="#8fc2ff" stopOpacity="0.55" />
      </linearGradient>
      <linearGradient id="cta-wave-bottom" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#4a9bff" stopOpacity="0" />
        <stop offset="0.45" stopColor="#4a9bff" stopOpacity="0.4" />
        <stop offset="1" stopColor="#0a58d6" stopOpacity="0.2" />
      </linearGradient>
    </defs>

    <rect width="1000" height="130" fill="url(#cta-base)" />

    {/* Light swoosh top-right */}
    <path
      d="M560 130 C640 70 720 45 800 40 C880 35 940 20 1000 0 L1000 130 Z"
      fill="url(#cta-wave-top)"
      opacity="0.55"
    />
    <path
      d="M700 0 C760 24 820 30 880 12 C920 0 960 0 1000 0 L1000 30 C940 38 880 52 820 62 C760 72 700 60 700 0 Z"
      fill="#7db6ff"
      opacity="0.22"
    />

    {/* Lower wave */}
    <path
      d="M340 130 C420 104 520 96 620 110 C720 124 860 112 1000 70 L1000 130 Z"
      fill="url(#cta-wave-bottom)"
    />
    <path
      d="M380 130 C470 112 560 108 650 118 C760 130 900 118 1000 92"
      fill="none"
      stroke="#8fc2ff"
      strokeOpacity="0.35"
      strokeWidth="1.5"
    />
  </svg>
);

export default CtaBackground;
