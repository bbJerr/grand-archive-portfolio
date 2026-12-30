import portraitSmall from '../../assets/images/portrait-480.webp'
import portrait from '../../assets/images/portrait-900.webp'
import spray from '../../assets/images/rose-spray.svg'

/** Oval gilt frame with a ribbon hanger and a spray of roses at its foot. */
export default function PortraitFrame({ className = '' }) {
  return (
    <div className={`relative mx-auto w-full max-w-[25rem] ${className}`}>
      <svg viewBox="0 0 200 56" className="mx-auto -mb-3 block w-2/5" aria-hidden="true">
        <path d="M100 0V20" stroke="#b49a68" strokeWidth="3" />
        <path
          d="M100 26C76 2 44 4 40 18 37 32 72 38 100 28 128 38 163 32 160 18 156 4 124 2 100 26Z"
          fill="#b9949c"
          stroke="#8d6069"
          strokeWidth="1.500"
        />
        <path d="M94 30 66 56 84 52 98 32ZM106 30 134 56 116 52 102 32Z" fill="#a87680" />
        <circle cx="100" cy="27" r="8" fill="#d3b1b4" stroke="#8d6069" strokeWidth="1.500" />
      </svg>
      <div className="relative aspect-[4/5] rounded-[50%] bg-[linear-gradient(135deg,#efdcae,#b49a68_28%,#8f7747_48%,#e3cd9a_66%,#a38853)] p-[4.5%] shadow-[0_26px_46px_-22px_rgb(38_59_82/0.6)]">
        <div className="size-full rounded-[50%] bg-[linear-gradient(315deg,#efdcae,#a38853_45%,#dcc697)] p-[1.6%]">
          <div className="relative size-full overflow-hidden rounded-[50%] bg-[#f1e5e9]">
            <img
              src={portrait}
              srcSet={`${portraitSmall} 480w, ${portrait} 900w`}
              sizes="(min-width: 30rem) 25rem, 90vw"
              width="900"
              height="1035"
              loading="lazy"
              alt="Portrait of Jerra Kirsten Javier"
              className="absolute top-[7%] left-1/2 w-[112%] max-w-none -translate-x-1/2"
            />
            {/* The photo has a flat backdrop (#f1e5e9); this shades it into a painted one. */}
            <div className="absolute inset-0 rounded-[50%] bg-[radial-gradient(circle_at_55%_40%,transparent_45%,rgb(119_80_82/0.35))] shadow-[inset_0_0_34px_rgb(60_42_40/0.5)]" />
          </div>
        </div>
      </div>
      <img src={spray} alt="" loading="lazy" className="relative mx-auto -mt-[17%] w-[88%]" />
    </div>
  )
}
