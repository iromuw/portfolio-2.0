import type { Project } from '~/content/projects/types'

export const mochi: Project = {
  slug: 'mochi',
  title: 'Mochi',
  summary:
    'A personal assistant Telegram bot that turns natural-language messages into tasks and reminds me before deadlines.',
  description:
    'Mochi is a Telegram bot for everyday life admin. Instead of filling in forms, I send a message in plain language and an LLM turns it into a structured task with a due date. A scheduled job checks upcoming deadlines and sends reminders, so bills and to-dos stop slipping through the cracks. It runs entirely on serverless infrastructure with no server to maintain.',
  category: ['Full-stack'],
  role: 'Solo Developer',
  year: '2026',
  status: 'Production',
  techStack: ['TypeScript', 'Cloudflare Workers', 'D1', 'Claude API', 'Telegram API'],
  tags: ['AI', 'Automation', 'Productivity'],
  links: {},
  contributions: [
    'Deployed a personal assistant bot on Cloudflare Workers (TypeScript) with a D1 database.',
    'Used an LLM to parse natural-language input into structured tasks.',
    'Scheduled deadline checks with a Cron Trigger that send Telegram notifications for upcoming items.',
  ],
  features: [
    'Natural-language task capture: just send a message',
    'Telegram reminders for upcoming deadlines',
    'Serverless deployment with no server to maintain',
  ],
  challenges:
    'Free-form messages are ambiguous, especially relative dates like "next Friday". The LLM extracts the intent, but the date handling and task state live in plain, testable code, so reminders fire at the right time even when the model is unsure.',
}
