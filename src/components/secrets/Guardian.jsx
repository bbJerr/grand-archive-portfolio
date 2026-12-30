/**
 * The Estate Guardian: a very round, very fluffy white cat with a blue eye on
 * her right, a yellow one on her left, and a lace collar. She lies on a ledge
 * at y = 120; her paws and tail hang below it.
 */

/** Joins points with rounded locks of fur. A positive `sweep` curls their tips forward. */
function locks(points, bulge, sweep) {
  return points
    .slice(1)
    .map(([x2, y2], i) => {
      const [x1, y1] = points[i]
      const [dx, dy] = [x2 - x1, y2 - y1]
      const length = Math.hypot(dx, dy)
      const [nx, ny] = [(dy / length) * bulge, (-dx / length) * bulge]
      const point = (along) => `${(x1 + dx * along + nx).toFixed(1)} ${(y1 + dy * along + ny).toFixed(1)}`
      return `C${point(0.2 + sweep)} ${point(0.8 + sweep)} ${x2.toFixed(1)} ${y2.toFixed(1)}`
    })
    .join('')
}

const BODY = `M112 58${locks([[112, 58], [138, 50], [164, 54], [185, 67], [198, 86], [203, 106], [196, 121]], 5, 0.16)}H70Z`
const HEAD = `M${locks(
  Array.from({ length: 16 }, (_, i) => {
    const turn = (i / 15) * Math.PI * 2 - Math.PI / 2
    return [76 + Math.cos(turn) * 41, 66 + Math.sin(turn) * 34]
  }),
  5,
  0.12,
).replace('C', '76 32C')}Z`
const TAIL = `M190 104${locks([[190, 104], [204, 92], [222, 96], [232, 112], [232, 131], [224, 148], [208, 156], [193, 147], [189, 130], [190, 104]], 6, 0.05)}Z`

const INK = '#7a6766'
const FUR = { fill: '#fffdfb', stroke: INK, strokeWidth: 2.2, strokeLinejoin: 'round', strokeLinecap: 'round' }
const STRAND = { fill: 'none', stroke: INK, strokeWidth: 1.6, strokeLinecap: 'round' }
const SHADE = '#e3dce6'
const LACE = [[41, 88], [47, 97], [56, 103], [66, 106], [77, 107], [88, 106], [98, 103], [107, 97], [113, 88]]

/** Half-lidded and unimpressed. `out` is -1 or 1, the way the lash flicks. */
function Eye({ x, out, iris }) {
  return (
    <g className="cat-eye">
      <ellipse cx={x} cy="65" rx="9.600" ry="10" fill={iris} stroke="#6b5550" strokeWidth="1.500" />
      <ellipse cx={x} cy="64.500" rx="6.200" ry="7.400" fill="#1b2b3d" />
      <circle cx={x + 2.2} cy="63.800" r="1.700" fill="#fff" />
      <circle cx={x - 2} cy="69" r="0.900" fill="#fff" />
      <path d={`M${x - out * 11.5} 62C${x - out * 11} 50 ${x + out * 11} 50 ${x + out * 11.5} 62 ${x + out * 6} 57 ${x - out * 5} 56.500 ${x - out * 11.5} 62Z`} fill={FUR.fill} />
      <path d={`M${x - out * 9.8} 61C${x - out * 5} 56.500 ${x + out * 5} 56.500 ${x + out * 10} 61.500L${x + out * 14} 59`} fill="none" stroke="#6b5550" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

export default function Guardian({ asleep = false, className = '' }) {
  return (
    <svg viewBox="0 0 240 172" className={className} aria-hidden="true">
      <g className="cat-tail">
        <path d={TAIL} {...FUR} />
        <path d="M194 132C200 140 212 140 217 134 222 138 228 136 231 131 230 142 224 149 216 152 204 157 194 148 194 132Z" fill={SHADE} />
        <path d="M207 104C202 110 202 117 206 122M214 107C211 112 211 116 213 120M210 145C215 145 219 142 221 138" {...STRAND} />
      </g>

      <g className="cat-breath">
        <path d={BODY} {...FUR} />
        <path d="M134 119C146 110 158 116 168 110 180 112 192 106 200 102 201 110 199 115 195 119Z" fill={SHADE} />
        <path d="M152 66C157 70 160 74 161 79M163 68C167 72 169 75 170 79M182 88C184 94 183 100 180 105M174 93C175 97 174 101 172 104M144 102C147 106 151 109 156 110" {...STRAND} />
      </g>

      <path d="M42 88 112 88 112 119.500H50Z" fill="#fffdfb" />
      {LACE.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="7.500" fill="#f6d9da" stroke="#c98f98" strokeWidth="1.600" />
      ))}

      {[56, 94].map((x) => (
        <g key={x}>
          <path d={`M${x - 11} 121C${x - 12} 113 ${x - 7} 109 ${x} 109 ${x + 7} 109 ${x + 12} 113 ${x + 11} 121 ${x + 10} 129 ${x + 6} 131 ${x} 131 ${x - 6} 131 ${x - 10} 129 ${x - 11} 121Z`} {...FUR} />
          <path d={`M${x - 3.5} 126V130M${x + 3.5} 126V130`} {...STRAND} />
        </g>
      ))}

      <g transform="rotate(-5 76 90)">
        <path d="M40 52C36 38 37 28 41 19 52 23 62 30 68 40ZM112 52C116 38 115 28 111 19 100 23 90 30 84 40Z" {...FUR} />
        <path d="M44 44C41 36 42 31 44 26 51 30 56 34 60 40ZM108 44C111 36 110 31 108 26 101 30 96 34 92 40Z" fill="#f0bfbf" />
        <path d={HEAD} {...FUR} />
        <ellipse cx="48" cy="79" rx="7" ry="4" fill="#f3cfcd" opacity="0.600" />
        <ellipse cx="104" cy="79" rx="7" ry="4" fill="#f3cfcd" opacity="0.600" />

        {asleep ? (
          <path d="M50 66C54 72 62 72 66 66M86 66C90 72 98 72 102 66" fill="none" stroke="#6b5550" strokeWidth="2.200" strokeLinecap="round" />
        ) : (
          <>
            <Eye x={58} out={-1} iris="#8fbfdf" />
            <Eye x={94} out={1} iris="#e8c24e" />
          </>
        )}
        <path d="M71.500 73.500C73 71.500 79 71.500 80.500 73.500 80 77 77.500 78.500 76 79 74.500 78.500 72 77 71.500 73.500Z" fill="#e58f98" stroke="#c96f7b" strokeWidth="0.800" />
        <path d="M76 79V82M76 82C75 83.500 73 84.500 70.500 85M76 82C77 83.500 79 84.500 81.500 85" fill="none" stroke="#8d6069" strokeWidth="1.400" strokeLinecap="round" />
        <path d="M46 76 22 71M46 80 21 82M47 84 26 92M106 76 130 71M106 80 131 82M105 84 126 92" stroke="#c4b3a9" strokeWidth="1" strokeLinecap="round" />
      </g>
    </svg>
  )
}
