import type { RawFileNode, RawSnippet } from '@/sections/about/types'

const ACF_SNIPPET: RawSnippet = {
  username: 'iromuw',
  createdAt: '08/12/2026',
  stars: 0,
  lang: 'typescript',
  code: `// Experience Highlight
const acf = {
  role: "UI/UX Designer (Volunteer)",
  focus: ["Design system", "Accessibility"],
  highlight: "Bridged design & frontend",
};`,
}

export const acf: RawFileNode = {
  type: 'file',
  iconColor: 'bg-slate-500',
  lang: 'md',
  content: `# UI/UX Designer (Volunteer)

## Australia Career Forum
*Oct 2022 – Aug 2023*

Designed the member portal for a non-profit community supporting Taiwanese professionals in Australia.

## Key Contributions

- Built a **Figma component library** to unify visual language across platform surfaces, reducing design-to-dev handoff friction.

- Designed interaction patterns in direct collaboration with frontend developers, applying accessibility considerations including colour contrast, focus states, and touch target sizing.`,
  snippets: [ACF_SNIPPET],
}
