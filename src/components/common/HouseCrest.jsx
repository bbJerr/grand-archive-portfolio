/**
 * Arms of House Javier: a rose above a shield bearing the letter J and an open
 * book, held by two rose branches. `simple` keeps only the shield, for small
 * sizes. public/favicon.svg mirrors the simple version.
 */
const LEAF = 'M0 0C4-7 13-9 21-2 13 6 5 6 0 0Z'
const BRANCH = [
  [70, 222, 200],
  [50, 206, 232],
  [38, 190, 182],
  [30, 168, 238],
  [22, 150, 196],
  [21, 126, 256],
  [18, 106, 216],
  [24, 86, 284],
]

function Branch() {
  return (
    <g>
      <path
        d="M92 230C52 222 20 176 26 78"
        fill="none"
        stroke="#b49a68"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {BRANCH.map(([x, y, turn]) => (
        <path
          key={y}
          d={LEAF}
          fill="#b49a68"
          transform={`translate(${x} ${y}) rotate(${turn})`}
        />
      ))}
    </g>
  )
}

function Rose() {
  return (
    <g transform="translate(100 34)" stroke="#8d6069" strokeWidth="1.1">
      <path d="M-20 18-40 24-28 8ZM20 18 40 24 28 8Z" fill="#b49a68" stroke="none" />
      {[0, 72, 144, 216, 288].map((a) => (
        <path
          key={a}
          d="M0-4C-17-9-17-30 0-28 17-30 17-9 0-4Z"
          fill="#b9949c"
          transform={`rotate(${a})`}
        />
      ))}
      {[36, 108, 180, 252, 324].map((a) => (
        <path
          key={a}
          d="M0-2C-11-5-11-20 0-18 11-20 11-5 0-2Z"
          fill="#d9babb"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r="6.5" fill="#ecd6d3" />
      <path d="M-3 1C-3-4 4-4 4 0 4 4-2 4-1 0" fill="none" />
    </g>
  )
}

export default function HouseCrest({ simple = false, title, className = '' }) {
  return (
    <svg
      viewBox={simple ? '40 52 120 176' : '0 0 200 244'}
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {!simple && (
        <>
          <Branch />
          <g transform="translate(200 0) scale(-1 1)">
            <Branch />
          </g>
        </>
      )}
      <path
        d="M46 66Q74 70 100 56 126 70 154 66V138C154 184 128 208 100 224 72 208 46 184 46 138Z"
        fill="#263b52"
        stroke="#b49a68"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M54 75Q78 77 100 66 122 77 146 75V138C146 178 124 200 100 214 76 200 54 178 54 138Z"
        fill="none"
        stroke="#dcc697"
        strokeWidth="1.2"
      />
      <path
        d="M87 84H122V88.500C115 89 113.500 91 113.500 97V130C113.500 146 103 154 91 154 80 154 74 148 74 141.500 74 136 78 132.500 82.500 132.500 87 132.500 90 135.500 90 139.500 90 143 87.500 145 87.500 147 87.500 149 89.500 150 92 150 98.500 150 101.500 144 101.500 133V97C101.500 91 99 89 87 88.500Z"
        fill="#dcc697"
      />
      <path
        d="M100 172C91 163 77 161 65 164V186C77 183 91 185 100 194 109 185 123 183 135 186V164C123 161 109 163 100 172Z"
        fill="#fbf8f1"
        stroke="#b49a68"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M100 172V194M71 170.500Q83 169 94 175M71 176.500Q83 175 94 181M129 170.500Q117 169 106 175M129 176.500Q117 175 106 181"
        fill="none"
        stroke="#b49a68"
        strokeWidth="1.3"
      />
      {!simple && <Rose />}
    </svg>
  )
}
