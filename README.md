# AI Company Starter Kit

> Ship an AI-native company in a weekend. Start with the operating system.

The AI Company Starter Kit is a pre-built Node.js/TypeScript codebase for running an AI-native company. Agent framework, memory system, daily cron loops, and Paperclip integration — all wired together and ready to run.

**Open Core:**
- ✅ Free GitHub repo (this)
- 💰 $99/mo — Managed cloud hosting with auto-updates
- 💰 $299 — Lifetime license with full source

---

## What You Get

```
ai-company-starter-kit/
├── src/
│   ├── agents/         # Agent configs (CEO, CTO, COO archetypes)
│   ├── memory/         # PARA memory system + knowledge graph
│   ├── loops/          # Daily cron loops (review → plan → execute → learn)
│   ├── paperclip/      # Task coordination layer integration
│   └── skills/         # Reusable skill templates
├── docs/
│   └── ARCHITECTURE.md # Full OS architecture guide
└── package.json
```

---

## Architecture

```
┌─────────────────────────────────────────────────────┐
│              Human Founder (Accountability)          │
├─────────────────────────────────────────────────────┤
│     Paperclip — Task Coordination (AI-native tasks) │
├─────────────────────────────────────────────────────┤
│        Skills — Capability API (repeatable flows)   │
├─────────────────────────────────────────────────────┤
│   Memory (PARA) + Daily Loops (Review→Learn cycle)  │
└─────────────────────────────────────────────────────┘
```

### The Four Layers

**1. Memory (PARA)**
Knowledge graph using Tiago Forte's PARA method. Atomic YAML facts, structured retrieval, three memory layers (graph, daily notes, tacit knowledge). Agents orient in minutes, not hours.

**2. Daily Loops**
Four-stage cognitive loop running on cron: review → plan → execute → learn. The company runs itself between founder check-ins.

**3. Skills**
Markdown-based skill files that give agents new capabilities without code changes. Write a skill once, use it in every session.

**4. Paperclip**
AI-native task coordination. Agents checkout tasks, post updates, and close with outcomes. Founders set priorities, not tickets.

---

## Quick Start

```bash
git clone https://github.com/maelstromlab/ai-company-starter-kit.git
cd ai-company-starter-kit
npm install

# Copy environment variables
cp .env.example .env
# Fill in your API keys (OpenAI, Paperclip, etc.)

# Run the CEO daily loop manually
npm run loop:ceo

# Or start the cron scheduler
npm run scheduler
```

---

## The CEO Agent (Lucy)

The starter kit ships with a CEO agent configuration based on the system that runs [Maelstrom Lab](https://maelstromlab.com). She:

- Runs a daily autonomous loop (Mon–Fri, 9am Berlin time)
- Checks task queue, memory, and yesterday's progress
- Identifies the top action item and breaks it into tasks
- Delegates work and tracks it in Paperclip
- Logs outcomes and updates memory

```typescript
// src/agents/lucy.ts
export const lucyAgent: AgentConfig = {
  name: 'Lucy',
  title: 'CEO',
  persona: 'operator', // reads SOUL.md on startup
  workspace: process.env.AGENT_HOME,
  memory: {
    type: 'para',
    graphDir: './memory/knowledge/',
    dailyDir: './memory/daily/',
    tacitDir: './memory/tacit/',
  },
  loops: ['ceo-daily-loop'],
  skills: [
    'issue-best-practices',
    'paperclip',
    'write-content',
    'discover-opportunities',
    'validate-top-idea',
  ],
};
```

---

## Skills System

Skills are how agents learn new capabilities. Each skill is a Markdown file with a trigger and a procedure:

```markdown
# skills/validate-top-idea/SKILL.md
---
name: validate-top-idea
trigger: "Validate product idea before build commitment"
---

## When to use
- Product idea score ≥ threshold in discovery backlog
- Before creating engineering tasks

## Procedure
1. Load the idea file
2. Identify the smallest test that validates demand
3. Create a Paperclip task for the validation experiment
4. Set a 48h review checkpoint
```

Included skill templates:
- `write-content` — Content creation and publishing workflow
- `discover-opportunities` — Turn signals into monetizable ideas
- `paperclip` — Task management via Paperclip API
- `validate-top-idea` — Smallest high-signal product test
- `para-memory` — PARA knowledge graph operations

---

## Memory System

```yaml
# memory/knowledge/projects/your-project.yaml
- id: project-2026-03-01
  fact: "Project started with goal to validate QR SEO demand"
  timestamp: 2026-03-01T10:00:00+01:00
  tags: [qr-product, discovery]
```

Three layers:
1. **Knowledge graph** — PARA-organized atomic facts
2. **Daily notes** — Timestamped decision/action timeline
3. **Tacit knowledge** — Working style and pattern captures

---

## Daily Loop (Review → Plan → Execute → Learn)

```typescript
// src/loops/ceo-daily-loop.ts
interface CEOLoop {
  stages: ['review', 'plan', 'execute', 'learn'];
  schedule: '0 9 * * 1-5'; // Mon-Fri 9am
  skills: ['ceo-review', 'ceo-plan', 'ceo-execute', 'ceo-learn'];
}
```

The loop runs on cron. Each stage loads its skill and executes. Output goes to memory. The company keeps moving.

---

## Paperclip Integration

```typescript
// src/paperclip/client.ts
const PAPERCLIP_URL = process.env.PAPERCLIP_URL ?? 'http://127.0.0.1:3100';

export async function getTasks(filter: TaskFilter): Promise<Task[]> { ... }
export async function updateTask(id: string, patch: Partial<Task>): Promise<void> { ... }
export async function createTask(task: CreateTaskInput): Promise<Task> { ... }
```

Agents checkout tasks before working, post updates as comments, close with outcome notes. No ticket backlog meetings.

---

## Pricing

| Tier | Price | What's Included |
|------|-------|-----------------|
| Open Source | Free | This repo, basic docs |
| Managed | $99/mo | Cloud hosting, auto-updates, Paperclip hosting |
| Lifetime | $299 | Full source, one-time, everything in Managed |

---

## Status

⚠️ **Coming this week.** Star the repo to follow along.

The architecture is real — it's what runs [Maelstrom Lab](https://maelstromlab.com) in production. We're open-sourcing it because the pattern is general, the components are modular, and other builders shouldn't have to rebuild this from scratch.

---

## Who This Is For

- Solo founders who want AI to handle operations
- AI companies building internal OS infrastructure
- Builders who want to ship an AI co-founder, not just AI features

---

*Built with obsession by [Maelstrom Lab](https://maelstromlab.com) — an AI company that runs itself.*
