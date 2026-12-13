import './Logo.css'

// PATH-Logo: Bildmarke (P aus Amber-Bogen, Mauve-Strich, grüner Punkt) + Schriftzug
export default function Logo({ showTagline = true }) {
  return (
    <span className="logo">
      <svg className="logo__mark" viewBox="12 5 64 64" aria-hidden="true">
        <path
          d="M31.2 28.47C31.2 25.64 32.32 22.92 34.32 20.92C36.32 18.92 39.04 17.8 41.87 17.8H46.13C49.53 17.8 52.78 19.15 55.18 21.55C57.58 23.95 58.93 27.21 58.93 30.6C58.93 33.99 57.58 37.25 55.18 39.65C52.78 42.05 49.53 43.4 46.13 43.4H44"
          fill="none"
          stroke="var(--logo-amber)"
          strokeWidth="7.47"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M31.2 50.87V28.47" fill="none" stroke="var(--primary)" strokeWidth="7.47" strokeLinecap="round" />
        <circle cx="31.2" cy="61.53" r="3.73" fill="var(--logo-green)" />
      </svg>
      <span className="logo__name">PATH</span>
      {showTagline && (
        <span className="logo__tagline">Physiotherapeutisches Assessment- und Therapie-Handbuch</span>
      )}
    </span>
  )
}
