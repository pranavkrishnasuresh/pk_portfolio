/**
 * Single source of truth for Explorations.
 *
 * To publish a new essay:
 * 1. Add an entry here with `slug`, `description`, and `publishedAt` (ISO date).
 * 2. Create `app/essays/<slug>/page.tsx` using `explorationMetadata(slug)`.
 * 3. Sitemap, RSS, and the Essays list update automatically from this file.
 */

export type ExplorationEntry = {
  title: string
  /** Display date as MM.DD.YY */
  date: string
  /** Calendar year for grouping */
  year: number
  /** If set, the piece is live at /essays/<slug> */
  slug?: string
  /** SEO / social description — required once published */
  description?: string
  /** ISO 8601 date for Article structured data + sitemap */
  publishedAt?: string
  /** Optional keywords for metadata */
  keywords?: string[]
}

export const explorations: ExplorationEntry[] = [
  {
    year: 2025,
    title: "GETASAP: AI-Native Fresh Produce Logistics",
    date: "08.01.25",
    slug: "getasap",
    publishedAt: "2025-08-01",
    description:
      "Why GETASAP is transforming fresh produce distribution and freight — an essay on AI, physical infrastructure, and an industry that has barely changed.",
    keywords: [
      "GETASAP",
      "Y Combinator",
      "fresh produce logistics",
      "AI freight",
      "cold chain",
      "produce distribution",
    ],
  },
  {
    year: 2022,
    title: "Why Science Is Still Slow",
    date: "08.10.22",
    slug: "why-science-is-still-slow",
    publishedAt: "2022-08-10",
    description:
      "A reflection on laboratory automation, a small stem-cell robot at GTRI, and why science still struggles to compound.",
    keywords: [
      "laboratory automation",
      "robotics",
      "stem cells",
      "GTRI",
      "science compounding",
    ],
  },
]

export function getExplorationPath(entry: ExplorationEntry) {
  return entry.slug ? `/essays/${entry.slug}` : undefined
}

export function getPublishedExplorations() {
  return explorations.filter(
    (entry): entry is ExplorationEntry & { slug: string } => Boolean(entry.slug)
  )
}

export function getExplorationBySlug(slug: string) {
  return explorations.find((entry) => entry.slug === slug)
}
