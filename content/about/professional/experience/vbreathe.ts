import type { RawFileNode, RawSnippet } from '@/sections/about/types'

const VBREATHE_SNIPPET: RawSnippet = {
  username: 'iromuw',
  createdAt: '08/12/2026',
  stars: 0,
  lang: 'typescript',
  code: `// Experience Highlight
const vbreathe = {
  role: "Software Engineer (Firmware & QA)",
  product: "Consumer smart air purifier",
  stack: ["ESP32", "STM32", "BLE", "Matter"],
  tools: ["Jira"],
};`,
}

export const vbreathe: RawFileNode = {
  type: 'file',
  iconColor: 'bg-slate-500',
  lang: 'md',
  content: `# Software Engineer (Firmware & QA)

## VBreathe
*Jun 2026 – Present*

Testing and debugging across hardware and software for a consumer smart air purifier.

## Key Contributions

- Perform functional testing and debugging across hardware and software, documenting and tracking defects in **Jira** through to resolution.

- Picked up embedded firmware fundamentals (**BLE/Matter** on **ESP32/STM32**) outside my prior frontend background, applying the same debugging and verification rigor to a new technical domain.`,
  snippets: [VBREATHE_SNIPPET],
}
