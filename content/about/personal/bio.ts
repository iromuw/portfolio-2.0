import type { RawFileNode, RawSnippet } from '@/sections/about/types'

const STATUS_SNIPPET: RawSnippet = {
  username: 'iromuw',
  createdAt: '08/12/2026',
  stars: 0,
  lang: 'typescript',
  code: `// Current Status
const status = {
  working: "Software Engineer (Firmware & QA) @ VBreathe",
  building: ["Flowpath", "Job Radar", "Mochi"],
  exploring: ["LLM integration", "DevOps", "Embedded basics"],
  lookingFor: "Full-stack / Frontend / Design Engineer roles",
};`,
}

const PHILOSOPHY_SNIPPET: RawSnippet = {
  username: 'iromuw',
  createdAt: '25/03/2026',
  stars: 3,
  lang: 'typescript',
  code: `// Philosophy
const philosophy = {
  code: "Readable > clever",
  ui: "Simple is powerful",
  product: "Build what matters",
};`,
}

const BIO_SNIPPET: RawSnippet = {
  username: 'iromuw',
  createdAt: '08/12/2026',
  stars: 3,
  lang: 'typescript',
  code: `// About Me
const developer = {
  name: "Mo-Yun (Mori) Wu",
  role: "Software Engineer",
  location: "Sydney",
  frontend: ["React", "TypeScript", "Next.js"],
  backend: ["Node.js", "PostgreSQL", "Prisma"],
  ops: ["Docker", "GitHub Actions", "Linux"],
};`,
}

export const bio: RawFileNode = {
  type: 'file',
  lang: 'md',
  iconColor: 'bg-red-400',
  content: `# About Me

Hi, I'm Mo-Yun (Mori) Wu, a Software Engineer based in Sydney.

I specialise in React and TypeScript, with production experience on healthcare and government web applications, shared component libraries, and accessibility-minded UI.

Beyond the frontend, I build and ship full-stack products end to end: **Flowpath**, a job application tracker on Next.js and PostgreSQL, and LLM-assisted automation tools like **Job Radar** and **Mochi**, deployed with Docker, CI/CD, and serverless infrastructure.

My background in product design shapes how I build: I care about both how things look and how they work.

I'm currently working across hardware and software QA at VBreathe, bringing the same debugging and verification rigor to embedded systems.`,
  snippets: [STATUS_SNIPPET, PHILOSOPHY_SNIPPET, BIO_SNIPPET],
}
