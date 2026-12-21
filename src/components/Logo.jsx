import LogoZeichen from './LogoZeichen.jsx'
import './Logo.css'

// PATH-Logo: Bildmarke (components/LogoZeichen.jsx) + Schriftzug
export default function Logo({ showTagline = true }) {
  return (
    <span className="logo">
      <LogoZeichen className="logo__mark" />
      <span className="logo__name">PATH</span>
      {showTagline && (
        <span className="logo__tagline">Physiotherapeutisches Assessment- und Therapie-Handbuch</span>
      )}
    </span>
  )
}
