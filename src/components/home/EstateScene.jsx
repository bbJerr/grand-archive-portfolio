import { useReducedMotion, useScroll, useTransform } from 'motion/react'
import * as m from 'motion/react-client'
import bough from '../../assets/images/rose-bough.svg'
import palaceTall from '../../assets/images/estate-palace-tall.svg'
import palaceWide from '../../assets/images/estate-palace-wide.svg'
import skyTall from '../../assets/images/estate-sky-tall.svg'
import skyWide from '../../assets/images/estate-sky-wide.svg'
import terraceTall from '../../assets/images/estate-terrace-tall.svg'
import terraceWide from '../../assets/images/estate-terrace-wide.svg'

/*
 * Three stacked paintings of the same view. To use painted artwork instead,
 * replace the files (2560x1440 wide, 1080x1920 tall); a single flat painting
 * can go in the sky layer with the other two removed.
 */
function Layer({ wide, tall, y }) {
  return (
    <m.picture style={{ y }} className="absolute inset-0 block will-change-transform">
      <source media="(max-aspect-ratio: 1/1)" srcSet={tall} />
      <img src={wide} alt="" className="size-full object-cover object-bottom" />
    </m.picture>
  )
}

const PETALS = [
  [12, 13, 19, -2],
  [28, 10, 24, -14],
  [44, 14, 21, -8],
  [55, 9, 26, -19],
  [66, 13, 18, -5],
  [74, 11, 23, -12],
  [85, 15, 20, -16],
  [93, 10, 25, -7],
  [101, 13, 22, -1],
]
const MOTES = [
  [52, 66, 7, 0],
  [61, 48, 9, -3],
  [70, 80, 8, -5],
  [79, 58, 10, -2],
  [88, 72, 7, -6],
  [94, 44, 9, -4],
]

export default function EstateScene() {
  const calm = useReducedMotion()
  const { scrollY } = useScroll()
  const skyY = useTransform(scrollY, [0, 900], [0, 130])
  const palaceY = useTransform(scrollY, [0, 900], [0, 60])

  return (
    <div aria-hidden="true" className="absolute inset-x-0 top-20 bottom-0 overflow-hidden">
      <Layer wide={skyWide} tall={skyTall} y={calm ? 0 : skyY} />
      <Layer wide={palaceWide} tall={palaceTall} y={calm ? 0 : palaceY} />
      {MOTES.map(([x, y, duration, delay]) => (
        <span
          key={x}
          className="mote"
          style={{ '--x': `${x}%`, '--y': `${y}%`, '--duration': `${duration}s`, '--delay': `${delay}s` }}
        />
      ))}
      <Layer wide={terraceWide} tall={terraceTall} />
      <img src={bough} alt="" className="absolute top-0 right-0 w-56 sm:w-80 xl:w-[26rem]" />
      {PETALS.map(([x, size, duration, delay], i) => (
        <span
          key={x}
          className={`petal ${i % 2 ? 'max-sm:hidden' : ''}`}
          style={{ '--x': `${x}%`, '--size': `${size}px`, '--duration': `${duration}s`, '--delay': `${delay}s` }}
        />
      ))}
    </div>
  )
}
