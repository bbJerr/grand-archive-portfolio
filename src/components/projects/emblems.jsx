/** Gilt motifs stamped on project covers. Drawn in a 160x160 field. */
const RAYS = Array.from({ length: 16 }, (_, i) => i * 22.5)

function SunAndMoon() {
  return (
    <>
      {RAYS.map((a, i) => (
        <path
          key={a}
          d={i % 2 ? 'M80 26V13' : 'M75 28 80 4 85 28Z'}
          fill={i % 2 ? 'none' : 'currentColor'}
          transform={`rotate(${a} 80 80)`}
        />
      ))}
      <circle cx="80" cy="80" r="46" />
      <path d="M80 34A46 46 0 0 0 80 126C58 112 56 96 66 88 58 82 60 76 66 72 58 58 64 44 80 34Z" fill="currentColor" />
      <path d="M92 70Q99 64 106 70M88 98Q98 106 108 94M80 126C74 112 74 100 82 90" />
    </>
  )
}

function Cards() {
  return (
    <>
      {[-24, 0, 24].map((a) => (
        <g key={a} transform={`rotate(${a} 80 140)`}>
          <rect x="54" y="32" width="52" height="76" rx="4" fill="var(--cloth)" />
          <rect x="59" y="37" width="42" height="66" rx="2" strokeWidth="1" />
        </g>
      ))}
      <path d="M80 48 85 63 100 63 88 72 92.500 87 80 78 67.500 87 72 72 60 63 75 63Z" fill="currentColor" stroke="none" />
      <path d="M36 142Q58 128 80 138 102 128 124 142M80 138V150" />
    </>
  )
}

function Letters() {
  return (
    <>
      <path d="M22 34H104Q112 34 112 42V84Q112 92 104 92H56L38 110V92H30Q22 92 22 84V42Q22 34 30 34Z" />
      <path d="M56 104H70L82 92H104Q112 92 112 84V60H130Q138 60 138 68V108Q138 116 130 116H124V134L106 116H64Q56 116 56 108Z" fill="currentColor" />
      <path d="M67 80C54 71 46 63 51 55 55 49 63 50 67 57 71 50 79 49 83 55 88 63 80 71 67 80Z" fill="currentColor" stroke="none" />
      <path d="M78 104H118" stroke="var(--cloth)" />
    </>
  )
}

function Chest() {
  return (
    <>
      <path d="M28 80H132V128H28ZM28 80V62Q28 38 52 38H108Q132 38 132 62V80" />
      <path d="M46 40V80M46 86V128M114 40V80M114 86V128" />
      <path d="M22 78H138V88H22Z" fill="currentColor" />
      <path d="M70 74H90V96Q80 106 70 96Z" fill="var(--cloth)" />
      <circle cx="80" cy="86" r="3.500" fill="currentColor" />
      <path d="M80 91V96" />
      <path d="M80 30C71 23 66 18 69 12 72 8 77 9 80 14 83 9 88 8 91 12 94 18 89 23 80 30Z" fill="currentColor" stroke="none" />
      <path d="M52 26V14M46 20H58M108 26V14M102 20H114" strokeWidth="1.600" />
    </>
  )
}

function Cloche() {
  return (
    <>
      <path d="M30 104C30 70 52 50 80 50 108 50 130 70 130 104Z" />
      <path d="M20 104H140L132 114H28Z" fill="currentColor" />
      <circle cx="80" cy="43" r="6.500" fill="currentColor" />
      <path d="M44 94C46 78 56 66 70 62" />
      <path d="M58 32C52 26 62 22 57 14M80 28C74 22 85 17 80 9M102 32C96 26 106 22 101 14" strokeWidth="1.800" />
      <path d="M46 128Q63 122 80 130 97 122 114 128" />
    </>
  )
}

function Crown() {
  return (
    <>
      <path d="M30 104 22 54 52 76 80 34 108 76 138 54 130 104Z" />
      <path d="M30 104H130V120H30Z" fill="currentColor" />
      <circle cx="22" cy="47" r="6" fill="currentColor" />
      <circle cx="80" cy="27" r="6.500" fill="currentColor" />
      <circle cx="138" cy="47" r="6" fill="currentColor" />
      <path d="M80 62 85 74 97 75 88 83 91 95 80 88 69 95 72 83 63 75 75 74Z" fill="currentColor" stroke="none" />
      <path d="M44 112H50M62 112H68M92 112H98M110 112H116" stroke="var(--cloth)" />
      <path d="M46 134Q63 128 80 136 97 128 114 134" />
    </>
  )
}

const EMBLEMS = {
  crown: Crown,
  sunAndMoon: SunAndMoon,
  cards: Cards,
  letters: Letters,
  chest: Chest,
  cloche: Cloche,
}

export default function Emblem({ id }) {
  const Motif = EMBLEMS[id]
  return (
    <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinejoin="round" strokeLinecap="round" className="w-full" aria-hidden="true">
      <Motif />
    </svg>
  )
}
