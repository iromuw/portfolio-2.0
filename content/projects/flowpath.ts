import type { Project } from '~/content/projects/types'

export const flowpath: Project = {
  slug: 'flowpath',
  title: 'Flowpath',
  summary:
    'A full-stack job application tracker that brings structure, clarity, and momentum to the job search process.',
  description:
    'Built out of firsthand frustration with spreadsheets and Notion templates, Flowpath is a purpose-built job search OS. Designed and developed end-to-end, from database schema to UI, with a focus on surfacing actionable insight from application data. Used daily during an active job search, it replaced ad-hoc tracking with structured status logging and a live analytics dashboard.',
  category: ['Full-stack', 'Product'],
  role: 'Product / Full Stack Developer',
  year: '2026',
  status: 'Featured',
  techStack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'NextAuth', 'Recharts', 'Vercel'],
  tags: ['Productivity', 'Data', 'SaaS'],
  image: '/projects/flowpath/cover.png',
  links: {
    caseStudy: '/projects/flowpath',
    github: 'https://github.com/iromuw/flowpath',
  },
  featured: true,
  contributions: [
    'Designed and built the full application from scratch: PostgreSQL schema, REST API with Prisma, and UI. Used it daily throughout an active job search to replace ad-hoc spreadsheet tracking.',
    'Built a responsive React interface with distinct mobile and desktop navigation patterns: bottom navigation and sheets on mobile, sidebar and detail panel on desktop, plus a web app manifest for home-screen install.',
    'Implemented credentials authentication (NextAuth, bcrypt), route protection, and a password reset flow.',
    'Built an analytics dashboard with Recharts, surfacing response rates across platforms and time to first reply.',
    'Added scheduled jobs on Vercel Cron, such as flagging applications with no reply, and a token-authenticated ingest API that Job Radar uses to sync new matches.',
  ],
  features: [
    'Dashboard with application status overview and momentum indicators',
    'Analytics page with response rates, platform performance, and weekly application volume',
    'Structured application log with status history, platform, and mode filters',
    'Saved jobs pipeline for pre-application research, fed automatically by Job Radar',
    'Calendar view for interviews and follow-ups',
  ],
  challenges:
    'Designing a data model flexible enough to handle the messiness of real job search data, including inconsistent job titles from URL-based imports, multi-platform tracking, and evolving application states, while keeping the UI simple and the insight actionable.',
}