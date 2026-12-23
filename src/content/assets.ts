// Vite hashes every file under src/assets; the maps turn a slug into its final URL.
const files = import.meta.glob<string>('../assets/{work,ring}/*.{avif,webp}', { eager: true, query: '?url', import: 'default' })

export const ringSrc = (slug: string) => files[`../assets/ring/${slug}.webp`]
export const workSrc = (slug: string, width: 400 | 800, format: 'avif' | 'webp') => files[`../assets/work/${slug}-${width}.${format}`]
