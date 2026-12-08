import type { RawFileNode, RawSnippet } from '@/sections/about/types'

const FRONTEND_SNIPPET: RawSnippet = {
  username: 'iromuw',
  createdAt: '08/12/2026',
  stars: 0,
  lang: 'typescript',
  code: `// Frontend
const frontend = {
  stack: ["React", "Next.js", "TypeScript", "React Native", "Vue"],
  ui: ["Component architecture", "Responsive design", "WCAG"],
};`,
}

const BACKEND_SNIPPET: RawSnippet = {
  username: 'iromuw',
  createdAt: '08/12/2026',
  stars: 0,
  lang: 'typescript',
  code: `// Backend & Data
const backend = {
  stack: ["Node.js", "FastAPI", "PostgreSQL", "Prisma"],
  ai: ["Anthropic API", "Structured output"],
};`,
}

const DEVOPS_SNIPPET: RawSnippet = {
  username: 'iromuw',
  createdAt: '08/12/2026',
  stars: 0,
  lang: 'typescript',
  code: `// DevOps
const devops = {
  stack: ["Docker", "GitHub Actions", "GitLab CI/CD"],
  infra: ["Ubuntu", "systemd", "Vercel", "Cloudflare Workers"],
};`,
}

export const skills: RawFileNode = {
  type: 'file',
  iconColor: 'bg-blue-400',
  lang: 'md',
  content: `# Skills

I approach engineering with a strong design background, focusing on interfaces that are both functional and easy to understand.

My experience spans frontend development, full-stack products, deployment, and most recently embedded QA.

## Languages
- TypeScript
- JavaScript
- HTML / CSS
- Python
- PHP

## Frontend
- React
- Next.js
- React Native
- Vue.js
- Tailwind CSS
- Sass
- Vuetify
- Component architecture, state management, responsive design, accessibility (WCAG)

## Backend & Data
- Node.js
- REST APIs
- FastAPI
- PostgreSQL
- MySQL
- Prisma
- LLM integration (Anthropic API)

## DevOps
- Docker
- GitHub Actions
- GitLab CI/CD
- Linux server administration (Ubuntu, systemd, SSH hardening)

## Testing
- Jest
- React Native Testing Library
- Functional QA
- Jira

## Design & Tools
- Figma
- Git
- Postman
- Agile / Scrum

## Also familiar with
- Embedded (foundational): C on ESP32 / STM32, BLE
- Kubernetes (introductory)`,
  snippets: [FRONTEND_SNIPPET, BACKEND_SNIPPET, DEVOPS_SNIPPET],
}
