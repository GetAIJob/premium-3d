import { useState } from 'react'
import { workSrc } from '../content/assets'
import { builds, GROUPS, type Build, type Group } from '../content/builds'
import { CASE_STUDIES } from '../content/site'

const FILTERS: { id: Group | 'all'; label: string }[] = [{ id: 'all', label: 'All' }, ...GROUPS]
const sizes = '(max-width: 699px) 92vw, (max-width: 1099px) 46vw, 590px'
const set = (slug: string, format: 'avif' | 'webp') => `${workSrc(slug, 400, format)} 400w, ${workSrc(slug, 800, format)} 800w`

function Card({ build, hidden }: { build: Build; hidden: boolean }) {
  return (
    <li className="card" hidden={hidden}>
      <picture>
        <source type="image/avif" srcSet={set(build.slug, 'avif')} sizes={sizes} />
        <img src={workSrc(build.slug, 400, 'webp')} srcSet={set(build.slug, 'webp')} sizes={sizes} alt={`First screen of ${build.name}`} width="800" height="500" loading="lazy" decoding="async" />
      </picture>
      <div className="card-body">
        <p className="status">{build.status}</p>
        <h3>{build.name}</h3>
        <p>{build.text}</p>
        <ul className="tags" aria-label="Stack">
          {build.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <a className="card-link" href={build.url} rel="noopener">
          {build.name} — {build.type} website&nbsp;<span aria-hidden="true">↗</span>
        </a>
        {build.caseLive && build.caseUrl && (
          <a className="case-link" href={build.caseUrl} rel="noopener">
            {build.name} case study
          </a>
        )}
      </div>
    </li>
  )
}

export function Gallery() {
  const [filter, setFilter] = useState<Group | 'all'>('all')
  const count = builds.filter((b) => filter === 'all' || b.group === filter).length
  return (
    <section id="portfolio" className="section" aria-labelledby="portfolio-title">
      <div className="wrap">
        <h2 id="portfolio-title">3D website examples, WebGL portfolio pieces and fast business sites</h2>
        <p className="section-intro">
          Every card opens the running build. The businesses in the demos are concepts, not clients. For the longer story behind the local-business work, read the{' '}
          <a href={CASE_STUDIES} rel="noopener">
            written case studies
          </a>
          .
        </p>
        <div className="filters" role="group" aria-label="Filter the gallery">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" data-filter={f.id} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
        <p className="count" role="status">
          Showing {count} of {builds.length} builds
        </p>
        <ul className="grid" data-filter={filter}>
          {builds.map((b) => (
            <Card key={b.slug} build={b} hidden={filter !== 'all' && b.group !== filter} />
          ))}
        </ul>
      </div>
    </section>
  )
}
