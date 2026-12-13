import { Link } from 'react-router-dom'
import './Button.css'

/*
  Ein Button für alle Fälle.
  variant: 'primary' (Mauve), 'accent' (Orange), 'secondary' (Umrandung), 'ghost' (nur Text)
  to: wenn gesetzt, wird der Button ein Link zu dieser Seite
*/
export default function Button({ variant = 'primary', size = 'md', to, className = '', children, ...rest }) {
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim()
  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  )
}
