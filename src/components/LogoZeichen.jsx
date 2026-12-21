/**
 * LogoZeichen.jsx – das PATH-Logo-Zeichen (P mit grünem Punkt), ohne Schriftzug
 * =====================================================================
 *
 * Pfade 1:1 aus dem Figma-Entwurf. Größe über CSS (height + width: auto),
 * das SVG skaliert mit. Farben in LogoZeichen.css.
 *
 * VERWENDUNG
 *   <LogoZeichen className="start__logo" />
 *   Dekorativ (aria-hidden) – der Name „PATH“ steht immer als Text daneben.
 *
 * VERWENDET IN
 *   - components/Logo.jsx (Bildmarke in der Topbar)
 *   - pages/StartPage.jsx (neben dem Titel und groß im Hintergrund)
 */

import './LogoZeichen.css'

/** @param {{ className?: string }} props */
export default function LogoZeichen({ className = '' }) {
  return (
    <svg className={`logo-zeichen ${className}`.trim()} viewBox="26 12 40 56" aria-hidden="true" focusable="false">
      <path
        className="logo-zeichen__bogen"
        d="M34.2 27.4667C34.2 24.6377 35.3238 21.9246 37.3242 19.9242C39.3246 17.9239 42.0377 16.8 44.8667 16.8H49.1333C52.5281 16.8 55.7838 18.1486 58.1843 20.5491C60.5848 22.9495 61.9333 26.2053 61.9333 29.6C61.9333 32.9948 60.5848 36.2505 58.1843 38.651C55.7838 41.0515 52.5281 42.4 49.1333 42.4H47"
      />
      <path className="logo-zeichen__stamm" d="M34.2 49.8667V27.4667" />
      <circle className="logo-zeichen__punkt" cx="34.2" cy="60.5334" r="3.7333" />
    </svg>
  )
}
