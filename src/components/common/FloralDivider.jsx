/** A rosebud between two trailing stems. Decorative only. */
function Stem() {
  return (
    <g>
      <path d="M118 14C94 4 78 24 54 14 38 8 22 12 2 13" fill="none" stroke="#b49a68" strokeWidth="1.2" />
      <path d="M98 10C96 2 88 0 82 1 84 8 90 12 98 10ZM74 17C74 25 66 28 60 26 62 19 67 16 74 17ZM46 11.500C43 4 36 3 31 5 34 11 39 13 46 11.500Z" fill="#b49a68" />
    </g>
  )
}

export default function FloralDivider({ className = '' }) {
  return (
    <svg viewBox="0 0 280 28" className={`h-7 w-[17.5rem] max-w-full ${className}`} aria-hidden="true">
      <Stem />
      <g transform="translate(280 0) scale(-1 1)">
        <Stem />
      </g>
      <g transform="translate(140 14)">
        <path d="M-9 4-19 0-9-4ZM9 4 19 0 9-4Z" fill="#b49a68" />
        <circle r="9.500" fill="#b9949c" />
        <path d="M-8 3C-4-9 7-8 7-1 7 5-3 6-3 0-3-3 2-3 2 0M-5 7C1 10 8 6 9 1" fill="none" stroke="#fbf8f1" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    </svg>
  )
}
