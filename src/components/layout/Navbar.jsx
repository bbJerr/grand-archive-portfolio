import { Menu, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router'
import { rooms } from '../../data/site'
import HouseCrest from '../common/HouseCrest'

export default function Navbar({ onCrestPress }) {
  const menu = useRef(null)

  // The menu only exists below the xl breakpoint; close it if the window grows.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 80rem)')
    const close = () => wide.matches && menu.current?.close()
    wide.addEventListener('change', close)
    return () => wide.removeEventListener('change', close)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-gold/60 bg-ivory">
      <div className="mx-auto flex h-20 max-w-[90rem] items-center justify-between px-5 md:px-10">
        <Link to="/" onClick={onCrestPress} className="flex touch-manipulation items-center gap-3">
          <HouseCrest simple className="h-13 w-auto" />
          <span className="font-display text-2xl leading-none font-semibold">House Javier</span>
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex gap-9">
            {rooms.map((room) => (
              <li key={room.path}>
                <NavLink to={room.path} end={room.path === '/'} className="gilt-link block text-center">
                  <span className="block font-display text-[1.2rem] leading-tight font-semibold">
                    {room.name}
                  </span>
                  <span className="block font-label text-[0.8rem] leading-tight">{room.plain}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => menu.current.showModal()}
          aria-haspopup="dialog"
          className="-mr-2 grid size-12 cursor-pointer place-items-center xl:hidden"
        >
          <Menu aria-hidden="true" />
          <span className="sr-only">Open menu</span>
        </button>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="menu-dialog on-navy m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-navy text-ivory"
      >
        <div className="flex min-h-full flex-col px-5 pb-10 md:px-10">
          <div className="flex h-20 shrink-0 items-center justify-between">
            <span className="flex items-center gap-3 font-display text-2xl font-semibold">
              <HouseCrest simple className="h-13 w-auto" />
              House Javier
            </span>
            <button
              type="button"
              onClick={() => menu.current.close()}
              className="-mr-2 grid size-12 cursor-pointer place-items-center"
            >
              <X aria-hidden="true" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav aria-label="Mobile" className="my-auto py-6">
            <ul className="mx-auto max-w-md">
              {rooms.map((room) => (
                <li key={room.path} className="border-b border-gold/35 last:border-0">
                  <NavLink
                    to={room.path}
                    end={room.path === '/'}
                    onClick={() => menu.current.close()}
                    className="flex items-baseline justify-between gap-4 py-4 hover:text-gilt aria-[current=page]:text-gilt"
                  >
                    <span className="font-display text-3xl leading-tight">{room.name}</span>
                    <span className="text-right font-label text-sm">{room.plain}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>
    </header>
  )
}
