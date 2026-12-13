import InfoTip from './InfoTip.jsx'
import HandbuchButton from './HandbuchButton.jsx'
import './Card.css'


export default function Card({ title, subtitle, info, handbuch, className = '', children }) {
  return (
      <section className={`card ${className}`.trim()}>
        {(title || info || handbuch) && (
            <div className="card__header">
              {title && <h2 className="card__title">{title}</h2>}
              {(info || handbuch) && (
                  <span className="card__tools">
              {info && <InfoTip label={`Info zu ${title}`}>{info}</InfoTip>}
                    {handbuch && <HandbuchButton id={handbuch} />}
            </span>
              )}
            </div>
        )}
        {subtitle && <p className="card__subtitle">{subtitle}</p>}
        {children && <div className="card__body">{children}</div>}
      </section>
  )
}