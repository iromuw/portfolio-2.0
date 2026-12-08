import type { Project } from '~/content/projects/types'

export const jobradar: Project = {
  slug: 'job-radar',
  title: 'Job Radar',
  summary:
    'A daily job-matching pipeline that collects remote postings, scores each one against my CV with an LLM, and pushes the best matches to Telegram.',
  description:
    'Scrolling job boards every morning was slow and noisy, so I automated it. Job Radar collects remote postings from three job boards, filters out roles that do not fit with rule-based checks, and asks Claude to score each remaining posting against my CV. Top matches arrive on Telegram each morning, and the full list syncs into Flowpath so tracking starts the moment a job is found. It runs unattended on a VPS, built and shipped through CI.',
  category: ['Full-stack'],
  role: 'Solo Developer',
  year: '2026',
  status: 'Featured',
  techStack: ['Python', 'Claude API', 'Docker', 'GitHub Actions', 'Linux', 'Telegram API'],
  tags: ['AI', 'Automation', 'Productivity'],
  links: {},
  featured: true,
  contributions: [
    'Built a pipeline (Python, Claude API) that collects remote postings from three job boards and filters them with rule-based checks for skills, seniority, region, and time zone.',
    'Scored each posting against my CV with an LLM using structured output: a 0 to 100 score plus a one-line reason.',
    'Sent top matches to Telegram and synced the full list to Flowpath through a token-authenticated ingest API.',
    'Containerised with Docker: GitHub Actions CI builds, tests, and pushes multi-arch images to GHCR.',
    'Deployed on an Ubuntu VPS (Oracle Cloud), scheduled with a systemd timer, with Telegram alerts on failure.',
  ],
  features: [
    'Rule-based pre-filtering before any LLM call, keeping API cost low',
    'LLM scoring against the CV with a short reason for every match',
    'Daily Telegram digest that never repeats a job already sent',
    'Automatic sync into Flowpath through an authenticated ingest API',
    'Failure alerts to Telegram so a broken run never goes unnoticed',
  ],
  challenges:
    'Job board data is messy: region limits hide inside free text, seniority shows up in titles and descriptions in different forms, and the same role is often posted twice. Layering cheap rule-based checks before the LLM kept results accurate and API costs predictable, while the systemd and CI setup let it run every day without me watching it.',
}
