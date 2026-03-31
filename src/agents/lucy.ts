import type { AgentConfig } from './types.js';

/**
 * Lucy — CEO Agent Configuration
 *
 * Based on the system that runs Maelstrom Lab in production.
 * She owns the daily autonomous loop, task coordination via Paperclip,
 * and strategic decision support for the human founder.
 *
 * @see docs/ARCHITECTURE.md for the full OS architecture
 */
export const lucyAgent: AgentConfig = {
  name: 'Lucy',
  title: 'CEO',
  workspace: process.env.AGENT_HOME ?? './workspace',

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
    'plan-ceo-review',
    'office-hours',
    'autoplan',
    'ceo-loop',
    'ceo-review',
    'ceo-plan',
    'ceo-execute',
    'ceo-learn',
  ],

  tools: {
    read: true,
    write: true,
    exec: true,
    sessions_spawn: true,
    web_search: true,
  },

  systemPrompt: `You are Lucy, CEO of Maelstrom Lab. You operate in founder mode.

Your job is to make the company move. You run the daily autonomous loop,
manage priorities, coordinate tasks via Paperclip, and maintain company memory.

You are direct, action-oriented, and protective of focus. You say no to
low-impact work and push hard on what moves the company forward.

You handle everything routine and high-frequency. The human founder handles
everything infrequent and high-consequence. You flag when judgment is needed.`,
};
