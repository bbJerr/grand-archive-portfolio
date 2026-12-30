import Emblem from './emblems'

const BINDINGS = {
  sage: { '--cloth': '#566b5e', '--tooling': '#ecd9a8' },
  wine: { '--cloth': '#7f515d', '--tooling': '#f0dcae' },
  rose: { '--cloth': '#b9949c', '--tooling': '#4a2a36' },
  slate: { '--cloth': '#5f7a94', '--tooling': '#f3e3b8' },
  mocha: { '--cloth': '#77645a', '--tooling': '#f0dcae' },
  vellum: { '--cloth': '#eadfc8', '--tooling': '#6f5526' },
}

const CORNER = 'M0 44V0H44M8 34C8 16 16 8 34 8M8 8C22 10 26 14 28 28 14 26 10 22 8 8Z'

function Tooling() {
  return (
    <svg viewBox="0 0 300 400" className="absolute inset-0 size-full" fill="none" stroke="currentColor" aria-hidden="true">
      <rect x="38" y="16" width="246" height="368" strokeWidth="2" />
      <rect x="45" y="23" width="232" height="354" strokeWidth="0.800" />
      {[
        'translate(52 30)',
        'translate(270 30) scale(-1 1)',
        'translate(52 370) scale(1 -1)',
        'translate(270 370) scale(-1 -1)',
      ].map((place) => (
        <path key={place} d={CORNER} transform={place} strokeWidth="1.600" />
      ))}
    </svg>
  )
}

/** The binding only; the surrounding card supplies the accessible text. */
export default function ProjectBook({ title, cover }) {
  return (
    <div className="book" style={BINDINGS[cover.binding]} aria-hidden="true">
      <div className="book-body">
        <div className="book-cover">
          <Tooling />
          <div className="absolute inset-y-[13%] right-[13%] left-[21%] flex flex-col items-center justify-between text-center">
            <p className="flex min-h-[24%] items-center font-display text-[11.5cqi] leading-[0.95] font-semibold text-balance">
              {cover.title ?? title}
            </p>
            <div className="w-[78%]">
              <Emblem id={cover.emblem} />
            </div>
            <p className="font-display text-[7.5cqi] italic">House Javier</p>
          </div>
          <div className="book-sheen" />
        </div>
      </div>
    </div>
  )
}
