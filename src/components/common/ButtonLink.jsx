import { Link } from 'react-router'

const VARIANTS = {
  solid: 'bg-navy text-ivory hover:bg-ink',
  paper: 'bg-vellum/90 text-navy hover:bg-vellum',
}

export default function ButtonLink({ to, variant = 'solid', className = '', children }) {
  return (
    <Link
      to={to}
      className={`bound inline-flex min-h-13 items-center justify-center px-8 py-3 text-center font-label text-[0.95rem] tracking-[0.06em] ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </Link>
  )
}
