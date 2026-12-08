import type { RawFileNode, RawSnippet } from '@/sections/about/types'

const TPI_SNIPPET: RawSnippet = {
  username: 'iromuw',
  createdAt: '08/12/2026',
  stars: 0,
  lang: 'typescript',
  code: `// Experience Highlight
const tpi = {
  role: "Frontend Engineer",
  stack: ["Vue", "TypeScript", "GitLab CI/CD"],
  domain: ["Healthcare", "Government"],
  highlights: [
    "Sole frontend on a hospital system",
    "Shared component library",
    "REST API integration",
  ],
};`,
}

export const tpi: RawFileNode = {
  type: 'file',
  iconColor: 'bg-slate-500',
  lang: 'md',
  content: `# Frontend Engineer

## TPI Software
*Jan 2020 – Jun 2022*

Built and maintained production web applications for healthcare and government clients in Taiwan.

## Key Contributions

- As the **sole frontend engineer** on a hospital appointment registration system at one of Taipei's largest public hospitals, configured and maintained the **GitLab CI/CD** deployment pipeline, troubleshooting build and release issues in a live production environment.

- Built the public-facing **NEAR** archival platform for a government client, implementing and integrating REST APIs and third-party services (Google Maps API, Google reCAPTCHA) with multi-language (i18n) support.

- Maintained a **shared component library** for consistent UI delivery, working daily with backend engineers and project managers in an Agile environment.`,
  snippets: [TPI_SNIPPET],
}
