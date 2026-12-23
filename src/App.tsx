import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Ring } from './components/Ring'
import { builds } from './content/builds'
import { CASE_STUDIES, CONTACT, PRICING, PRIVACY, STUDIO, TERMS, YEAR } from './content/site'

export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <span id="top" />
      <Header />
      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero-copy">
            <h1 id="hero-title">3D web design gallery: live builds you can open</h1>
            <p className="lead">{builds.length} GrowthSite builds on one wall. Turn the ring, then open any of them.</p>
            <p className="actions">
              <a className="btn btn-primary" href="#portfolio">
                Browse the gallery
              </a>
              <a className="btn btn-line" href={CONTACT} rel="noopener">
                Start a project
              </a>
            </p>
          </div>
          <Ring />
        </section>
        <Gallery />
        <section id="tech-stack" className="section band" aria-labelledby="tech-title">
          <div className="wrap narrow">
            <h2 id="tech-title">How these are built</h2>
            <p>This page is written in React and built with Vite. Its HTML is rendered ahead of time, so the headline, every card and every link are readable before any script runs, and also without scripts.</p>
            <p>
              The ring at the top starts as ordinary images arranged with CSS perspective. When the browser is idle, React Three Fiber replaces them with curved planes carrying the same screenshots, placed by the same numbers so nothing jumps. The canvas draws only when the ring moves: by dragging, with the arrow buttons or keys, or as you scroll, which GSAP ScrollTrigger reads without pinning the page. It skips drawing when off screen or in a hidden tab.
            </p>
            <p>Visitors who prefer reduced motion, use data saving or have no WebGL 2 keep the image ring. Fonts and pictures are served from this site. Each card lists the stack of its own build, taken from that project.</p>
          </div>
        </section>
        <section id="contact" className="section contact" aria-labelledby="contact-title">
          <div className="wrap narrow">
            <h2 id="contact-title">Want your business on a wall like this?</h2>
            <p>Say what you do and what the site has to achieve. The form is on the studio site.</p>
            <p className="actions">
              <a className="btn btn-primary" href={CONTACT} rel="noopener">
                Start a project
              </a>
            </p>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="wrap footer-row">
          <p>
            Built by{' '}
            <a href={STUDIO} rel="noopener">
              GrowthSite
            </a>
          </p>
          <ul>
            <li>
              <a href={CASE_STUDIES} rel="noopener">
                Written case studies
              </a>
            </li>
            <li>
              <a href={PRICING} rel="noopener">
                Pricing
              </a>
            </li>
            <li>
              <a href={PRIVACY} rel="noopener">
                Privacy
              </a>
            </li>
            <li>
              <a href={TERMS} rel="noopener">
                Terms
              </a>
            </li>
          </ul>
          <p>© {YEAR} GrowthSite</p>
        </div>
      </footer>
    </>
  )
}
