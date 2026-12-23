// Single source of the gallery. Facts: each build's live page on 2026-12-23 and its repository's package.json
// (docs/portfolio2/day11/CONTENT_SOURCES.md). Keep gs.config.json `items` in step with this list.
export type Group = 'local' | 'saas' | '3d'
export interface Build {
  slug: string
  name: string
  /** Used in the card link name: "<name> — <type> website". */
  type: string
  group: Group
  status: 'Concept build (demo business)' | 'Studio concept'
  text: string
  stack: string[]
  url: string
  caseUrl?: string
  /** The case-study pages are built on Days 12–13; no link is rendered until then. */
  caseLive: boolean
}

export const GROUPS: { id: Group; label: string }[] = [
  { id: 'local', label: 'Local business' },
  { id: 'saas', label: 'SaaS & product' },
  { id: '3d', label: '3D & WebGL' },
]

const site = (slug: string) => `https://${slug}.risesitelab.com/`
const STATIC = ['HTML', 'CSS', 'JavaScript']
const caseStudy = (slug: string) => `https://risesitelab.com/case-studies/${slug}`

function build(b: Omit<Build, 'url' | 'caseLive' | 'status' | 'caseUrl'>, demo = false, caseSlug?: string): Build {
  return { ...b, status: demo ? 'Concept build (demo business)' : 'Studio concept', url: site(b.slug), caseUrl: caseSlug && caseStudy(caseSlug), caseLive: false }
}

export const builds: Build[] = [
  build({
    slug: 'lumen',
    name: 'Lumen',
    type: 'SaaS product',
    group: 'saas',
    text: 'A dark product site for an imagined AI command center. The first screen holds a working mock of an agent run, from trigger to delivery, so visitors see the product before reading about it. Pricing, changelog and sign-in pages complete the set.',
    stack: ['Astro', 'Tailwind CSS'],
  }),
  build({
    slug: 'signalflow',
    name: 'SignalFlow',
    type: 'decision-tracking SaaS',
    group: 'saas',
    text: 'Marketing pages and a product interface for a decision-tracking workspace. Warm cream surfaces, a serif headline and one slowly turning 3D core set it apart from the usual blue dashboard look. Features, pricing and questions follow in a single scroll.',
    stack: ['Next.js', 'React Three Fiber', 'Tailwind CSS'],
  }),
  build({
    slug: 'premium-dashboard',
    name: 'Premium Dashboard',
    type: 'analytics dashboard',
    group: 'saas',
    text: 'A reusable analytics template that switches between four presets: model performance, revenue, product and executive views. Metrics, palette and sample data are declared in configuration files, and the charts include area, radar, scatter, bar, donut, heatmap and timeline. A packages section compares three tiers.',
    stack: ['Astro', 'React', 'Recharts'],
  }),
  build({
    slug: 'helios',
    name: 'HELIOS',
    type: '3D editorial',
    group: '3d',
    text: 'An ivory, paper-grain study of light. A glass prism splits a beam across the opening screen, then five numbered plates walk through refraction, dispersion and shadow. It shows that a WebGL page can stay bright, quiet and readable. Text stays on calm paper.',
    stack: ['React Three Fiber', 'GSAP', 'Vite'],
  }),
  build({
    slug: 'aether',
    name: 'ÆTHER',
    type: '3D luxury concept',
    group: '3d',
    text: 'A warm, dark homepage concept built around a wireframe solid lit from within in amber. Six design pillars each open into a short study, with editorial type and slow parallax carrying the pace. It is aimed at brands that want atmosphere first.',
    stack: ['React Three Fiber', 'GSAP', 'Vite'],
  }),
  build({
    slug: 'nocturne',
    name: 'NOCTURNE',
    type: '3D cinema concept',
    group: '3d',
    text: 'A midnight projection room. A violet beam crosses the screen, a strip of film curls through it, and five imagined scenes can be swiped like a reel. Film grain and a pause control keep the mood adjustable for every visitor.',
    stack: ['React Three Fiber', 'GSAP', 'Vite'],
  }),
  build(
    {
      slug: 'lovely-nails',
      name: 'Lovely Nails',
      type: 'nail salon',
      group: 'local',
      text: 'A nail studio site for Eindhoven where every treatment carries a starting price. Close-up photography, a rose accent and a booking form that fits a phone screen keep the path from first look to appointment request short. Six treatments are listed.',
      stack: STATIC,
    },
    true,
    'nail-salon-website',
  ),
  build(
    {
      slug: 'plantin-beauty',
      name: 'Plantin Beauty Studio',
      type: 'beauty studio',
      group: 'local',
      text: 'An Antwerp studio for brows, lashes and facials, laid out like a printed menu. Each line shows duration and price, and picking a treatment fills it into the booking form. Soft daylight photography sets a calm tone. Selected work follows the menu.',
      stack: ['React', 'Tailwind CSS', 'Vite'],
    },
    true,
    'beauty-studio-website',
  ),
  build(
    {
      slug: 'beaute-toulouse',
      name: 'Ongles & Beauté',
      type: 'French nail salon',
      group: 'local',
      text: 'A French-language salon concept for Toulouse with a shade chart near the top and six services listed with price and length. Arched photo frames and muted rose and sage keep it distinct from the other nail site here. Booking sits at the bottom.',
      stack: ['React', 'Tailwind CSS', 'Vite'],
    },
    true,
    'nail-salon-website',
  ),
  build(
    {
      slug: 'napoli-ink',
      name: 'Napoli Ink Studio',
      type: 'tattoo studio',
      group: 'local',
      text: 'A dark, editorial tattoo and piercing concept set in Naples. Six services show their starting prices, the session is explained step by step, and aftercare has its own section, which answers common questions before anyone writes to the studio. A work grid follows.',
      stack: STATIC,
    },
    true,
    'tattoo-studio-website',
  ),
  build(
    {
      slug: 'belleza-depilaria-valencia',
      name: 'Belleza Depilaria',
      type: 'Spanish waxing studio',
      group: 'local',
      text: 'A Spanish-language concept for hair removal and skin care in Valencia. Candlelit still life replaces stock faces, the visit is described before the price list, and the booking form is written for someone holding a phone. Questions about appointments are answered.',
      stack: STATIC,
    },
    true,
    'waxing-studio-website',
  ),
  build(
    {
      slug: 'lea-maquillage-nice',
      name: 'Léa Maquillage Permanent',
      type: 'permanent make-up',
      group: 'local',
      text: 'A French permanent make-up studio for Nice, light and Provençal. Brows, lips and eyeliner each state a price and the touch-up timing, and a four-step session outline helps a first-time client know what will happen. A detail gallery shows brows and lips.',
      stack: STATIC,
    },
    true,
    'permanent-makeup-website',
  ),
  build(
    {
      slug: 'studio-confidence',
      name: 'Studio Confidence',
      type: 'brow studio',
      group: 'local',
      text: 'A Marseille brow studio concept in crisp white and deep teal. A wide eye close-up opens the page, and a plain comparison of nanoblading, microshading and powder brows helps visitors choose before they book. Four service areas are priced and explained.',
      stack: STATIC,
    },
    true,
    'permanent-makeup-website',
  ),
  build(
    {
      slug: 'cabiria-tattoo-naples',
      name: 'Cabiria Tattoo',
      type: 'fineline tattoo',
      group: 'local',
      text: 'An Italian-language fineline studio with numbered sections in near-black and sand. Visitors can preview their own word in the lettering style, read starting prices and find answers on durability and healing before asking for a consultation. Piercing is listed too.',
      stack: STATIC,
    },
    true,
    'tattoo-studio-website',
  ),
  build(
    {
      slug: 'gallo-beauty',
      name: 'Gallo Beauty',
      type: 'hair salon',
      group: 'local',
      text: 'An Italian hair salon site for Palermo with a flowing 3D silk backdrop behind the headline. Services, a gallery of looks and an appointment request form follow in soft blush and gold, designed for phones first. Opening hours and the privacy note close it.',
      stack: ['React', 'Three.js', 'Vite'],
    },
    false,
    'hair-salon-website',
  ),
]

/** Front-of-ring order; textures and poster use the same files. */
export const RING = ['lumen', 'lovely-nails', 'helios', 'plantin-beauty', 'signalflow', 'napoli-ink', 'nocturne', 'lea-maquillage-nice', 'premium-dashboard', 'aether']
export const ringBuilds = RING.map((slug) => builds.find((b) => b.slug === slug)!)
