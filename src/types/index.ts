export interface PortfolioItem {
  id: string
  title: string
  category: string
  tag: string
  url: string
  description: string
  tech: string[]
  colSpan: number
  rowSpan: number
}

export interface TechSlide {
  id: number
  icon: string
  title: string
  subtitle: string
  body: string
  tag: string
}

export interface MousePosition {
  x: number
  y: number
  normalizedX: number
  normalizedY: number
}
