import { useRef } from 'react'
import { CONTACT, NAV } from '../content/site'

export function Header() {
  const drawer = useRef<HTMLDialogElement>(null)
  const close = () => drawer.current?.close()
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href="#top">
          GrowthSite <span>3D Gallery</span>
        </a>
        <nav className="nav-desktop" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-primary header-cta" href={CONTACT} rel="noopener">
          Start a project
        </a>
        <button type="button" className="menu-btn" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}>
          Menu
        </button>
      </div>
      <dialog ref={drawer} className="drawer" aria-label="Menu" onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="drawer-panel">
          <button type="button" className="menu-close" onClick={close}>
            Close
          </button>
          <nav aria-label="Menu links">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={close}>
                {n.label}
              </a>
            ))}
          </nav>
          <a className="btn btn-primary" href={CONTACT} rel="noopener">
            Start a project
          </a>
        </div>
      </dialog>
    </header>
  )
}
