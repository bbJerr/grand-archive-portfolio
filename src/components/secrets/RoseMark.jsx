/** A small rose: plain gold until it has been found, then in bloom. */
export default function RoseMark({ found = false, className = '' }) {
  return (
    <svg viewBox="-20 -20 40 40" className={className} aria-hidden="true">
      <path d="M-9 9-19 13-13 3ZM9 9 19 13 13 3Z" fill="#8a7340" />
      <g stroke="#7d6630" strokeWidth="1.100">
        {[0, 72, 144, 216, 288].map((turn) => (
          <path key={turn} d="M0-1C-11-4-11-17 0-16 11-17 11-4 0-1Z" fill={found ? '#c99ca2' : '#c8ab6b'} transform={`rotate(${turn})`} />
        ))}
        {[36, 108, 180, 252, 324].map((turn) => (
          <path key={turn} d="M0 0C-7-2-7-11 0-10 7-11 7-2 0 0Z" fill={found ? '#ecd6d3' : '#e3cd9a'} transform={`rotate(${turn})`} />
        ))}
        <circle r="3.600" fill="#f6e7bd" />
      </g>
    </svg>
  )
}
