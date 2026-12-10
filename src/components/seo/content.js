/* Section labels + layout numbers for the SEO page.
   The real content (services, projects, tools, CTA) lives in src/data/seoContent.js. */
import { SERVICES } from '../../data/seoContent'

export const LABELS = {
  statementEyebrow: 'Our approach',
  servicesEyebrow: 'System',
  servicesTitle: 'What we cover',
  servicesText: 'Four parts of SEO, handled together so every piece supports the others.',
  projectsTitle: 'Planes are at the heart of our work',
  projectsText: 'Real businesses, real searches. Here is how we helped them show up where customers look.',
  toolsEyebrow: 'Toolkit',
  toolsTitle: 'Tools we use',
  toolsText: 'The same platforms the search engines and the best agencies work with.',
}

// the data file lists "Local SEO" twice – show every service only once
export const SERVICE_LIST = SERVICES.filter((s, i, a) => a.findIndex((x) => x.title === s.title) === i)

// pager labels for the project card (one entry per image the project actually has)
export const projectViews = (p) => [
  { key: 'analytics', label: 'Results', ...p.analytics },
  ...p.serp.map((s, i) => ({ key: `serp-${i}`, label: p.serp.length > 1 ? `Google ${i + 1}` : 'Google', ...s })),
]
