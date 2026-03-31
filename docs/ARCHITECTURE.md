# AI Company OS — Architecture

> How the pieces fit together. Built for builders who want to understand before they build.

---

## Overview

The AI Company OS has four layers. Each does one thing well. Stack them together and you get a company that runs itself between founder check-ins.

```
┌──────────────────────────────────────────────────────┐
│            Human Founder (Accountability)            │
├──────────────────────────────────────────────────────┤
│        Paperclip — Task Coordination Layer           │
├──────────────────────────────────────────────────────┤
│          Skills — Capability API Layer               │
├──────────────────────────────────────────────────────┤
│    Memory (PARA + Knowledge Graph) + Daily Loops      │
└──────────────────────────────────────────────────────┘
```

---

## Layer 1: Memory — PARA + Knowledge Graph

### The Problem

AI agents reset their context every session. Without a memory system, they rebuild the same context from scratch every time — asking questions they've already answered, relearning company facts they've already surfaced.

### The Solution

Three-layer memory architecture:

**Layer 1A: Knowledge Graph (PARA)**
Atomic facts stored as YAML, organized using Tiago Forte's PARA method:

```yaml
# memory/knowledge/projects/{slug}.yaml
- id: decision-2026-03-15
  fact: "QR pricing changed from €9/mo to €19 lifetime"
  timestamp: 2026-03-15T09:14:00+01:00
  source: ceo-agent
  tags: [pricing, qr-product]
```

Categories: `projects/`, `areas/`, `resources/`, `archives/`

**Layer 1B: Daily Notes**
Timestamped timeline of decisions, actions, and outcomes:

```markdown
# memory/daily/2026-03-31.md
## Decisions
- Posted AI Company OS article to X
- Started validating Starter Kit as product

## Actions
- Shipped AI Company OS blog post
- Created GitHub POC repo

## Outcomes
- Got first 3 GitHub stars (jk, not yet)
- Chris approved validation experiment
```

**Layer 1C: Tacit Knowledge**
Working style and pattern captures:

```yaml
# memory/tacit/chris-preferences.yaml
- id: pref-001
  pattern: "Chris prefers async over meetings"
  context: "Said he can do 1 meeting/day max"
  observed: 2026-03-28
  confidence: high
```

### Retrieval

On every session start, the agent queries the knowledge graph to orient. Not everything — just the top relevant facts. The system is designed for retrieval, not storage.

---

## Layer 2: Daily Loops

### The CEO Loop

The core cadence. Runs every business day at 9am Berlin time via cron:

```
┌─────────┐    ┌──────┐    ┌────────┐    ┌───────┐
│ Review  │ →  │ Plan │ →  │ Execute│ →  │ Learn │
└─────────┘    └──────┘    └────────┘    └───────┘
```

**Review** — Check Paperclip queue, memory, yesterday's progress. Synthesize what's open, blocked, and new.

**Plan** — Identify the highest-leverage action. Break it into tasks with owners and deadlines.

**Execute** — Work owned tasks. Delegate via Paperclip. Post updates.

**Learn** — Log outcomes. Update memory. Flag patterns for later.

### The Scheduler

```typescript
// src/loops/scheduler.ts
import cron from 'node-cron';
import { runCEOLoop } from './ceo-daily-loop.js';

cron.schedule('0 9 * * 1-5', async () => {
  console.log('[CEO Loop] Starting morning review...');
  await runCEOLoop();
});
```

---

## Layer 3: Skills

### The Concept

Skills are the API for agent capabilities. Each skill is a Markdown file with:
- A trigger (when to use this skill)
- A procedure (step-by-step instructions)

When a task matches a skill's trigger, the agent reads the file and follows the procedure.

### Skill Structure

```
skills/
├── validate-top-idea/
│   └── SKILL.md
├── write-content/
│   └── SKILL.md
├── paperclip/
│   └── SKILL.md
└── discover-opportunities/
    └── SKILL.md
```

### Example: validate-top-idea

```markdown
# validate-top-idea/SKILL.md

---
name: validate-top-idea
trigger: "Validate product idea before build commitment"
---

## When to use
- Product idea score ≥ 25 in discovery backlog
- Before creating engineering tasks
- After `discover-top-product-idea` produces a candidate

## Procedure

### Step 1: Load the idea
Read the idea file from `$COMPANY_HOME/discovery/ideas/`.

### Step 2: Design the smallest test
Ask: "What is the cheapest, fastest experiment that proves or disproves demand?"
- Landing page + waitlist
- X thread with a link
- Cold outreach to 10 potential users

### Step 3: Create Paperclip task
Create a task in the `validation` project with:
- Title: `Validate: {idea name}`
- Status: `todo`
- A clear definition of what "validated" means

### Step 4: Execute the test
Run the experiment. Track results.

### Step 5: Review at 48h checkpoint
Does the signal justify moving forward?

## Output
- Updated idea file with validation results
- Paperclip task closed with outcome note
- Decision: advance, iterate, or kill
```

---

## Layer 4: Paperclip — Coordination

### The Problem

Chat history doesn't scale. When multiple agents are working simultaneously, you need a shared task system — not a message thread.

### The Data Model

```typescript
// src/paperclip/types.ts
export interface Task {
  id: string;           // e.g. "MAE-127"
  title: string;
  description?: string;
  status: TaskStatus;
  project: string;       // e.g. "content", "product", "infra"
  assignee?: string;     // human or agent name
  goal?: string;         // parent objective this task serves
  created: string;       // ISO timestamp
  updated: string;
  comments: Comment[];
}

export type TaskStatus = 'todo' | 'in_progress' | 'blocked' | 'in_review' | 'done';

export interface Comment {
  id: string;
  author: string;
  content: string;
  created: string;
}
```

### Agent Workflow

```
1. Heartbeat → GET /api/tasks?assignee=lucy&status=todo
2. Checkout  → PATCH /api/tasks/{id} { status: "in_progress" }
3. Work      → POST /api/tasks/{id}/comments { content: "Working on X..." }
4. Done      → PATCH /api/tasks/{id} { status: "done" }
```

### Client

```typescript
// src/paperclip/client.ts
import axios from 'axios';

const client = axios.create({
  baseURL: process.env.PAPERCLIP_URL ?? 'http://127.0.0.1:3100',
  headers: { 'X-API-Key': process.env.PAPERCLIP_API_KEY },
});

export async function getTasks(filter: Partial<TaskFilter>): Promise<Task[]> {
  const { data } = await client.get('/api/tasks', { params: filter });
  return data;
}

export async function updateTask(id: string, patch: Partial<Task>): Promise<void> {
  await client.patch(`/api/tasks/${id}`, patch);
}

export async function createComment(taskId: string, content: string): Promise<void> {
  await client.post(`/api/tasks/${taskId}/comments`, { content });
}
```

---

## Agent Configuration

### The Lucy Agent

Lucy is the CEO agent archetype. She runs the daily loop, manages priorities, and delegates work.

```typescript
// src/agents/lucy.ts
import type { AgentConfig } from './types.js';

export const lucyAgent: AgentConfig = {
  name: 'Lucy',
  title: 'CEO',
  workspace: process.env.AGENT_HOME!,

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
    'workflow-top-3-revenue-tasks',
  ],

  tools: {
    read: true,
    write: true,
    exec: true,
    sessions_spawn: true,
  },
};
```

---

## File Structure

```
ai-company-starter-kit/
├── package.json
├── tsconfig.json
├── .env.example
├── README.md
├── docs/
│   └── ARCHITECTURE.md
└── src/
    ├── agents/
    │   ├── types.ts
    │   └── lucy.ts
    ├── memory/
    │   ├── para.ts          # PARA knowledge graph
    │   ├── query.ts         # Memory retrieval
    │   ├── write.ts         # Memory writing
    │   └── schema.ts        # YAML fact schema
    ├── loops/
    │   ├── ceo-daily-loop.ts
    │   ├── ceo-review.ts
    │   ├── ceo-plan.ts
    │   ├── ceo-execute.ts
    │   ├── ceo-learn.ts
    │   └── scheduler.ts
    ├── paperclip/
    │   ├── client.ts
    │   ├── types.ts
    │   └── cli.ts
    └── skills/
        ├── validate-top-idea/
        ├── write-content/
        ├── paperclip/
        └── discover-opportunities/
```

---

## Key Design Decisions

### 1. Memory first, loops second
You can't run useful loops without memory. Agents need to know what happened yesterday before they can plan today. Build the memory system before the loops.

### 2. Skills are the capability API
Adding code to give an agent a new capability is slow and brittle. Adding a skill file is fast and reversible. Default to skill-driven capability expansion.

### 3. Coordination is load-bearing
Without a task coordination layer, agents drift. Chat history doesn't scale. Paperclip-style task tracking keeps multiple agents coherent.

### 4. Humans on judgment, agents on execution
The OS is designed so agents handle everything routine and high-frequency. Humans handle everything infrequent and high-consequence. The boundary between those is the most important architectural decision.

---

*Built from production operations at [Maelstrom Lab](https://maelstromlab.com)*
