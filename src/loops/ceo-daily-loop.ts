// CEO Daily Loop — Review → Plan → Execute → Learn
//
// Runs every business day at 9am Berlin time.
// Orchestrates the four stages via skill loading.

import { runReview } from './ceo-review.js';
import { runPlan } from './ceo-plan.js';
import { runExecute } from './ceo-execute.js';
import { runLearn } from './ceo-learn.js';

export interface LoopContext {
  date: string;
  workspace: string;
  memory: {
    graphDir: string;
    dailyDir: string;
  };
}

export async function runCEOLoop(): Promise<void> {
  const context: LoopContext = {
    date: new Date().toISOString().split('T')[0],
    workspace: process.env.AGENT_HOME ?? './workspace',
    memory: {
      graphDir: './memory/knowledge/',
      dailyDir: './memory/daily/',
    },
  };

  console.log(`[CEO Loop] Starting for ${context.date}`);

  console.log('[CEO Loop] Stage 1/4: Review');
  await runReview(context);

  console.log('[CEO Loop] Stage 2/4: Plan');
  await runPlan(context);

  console.log('[CEO Loop] Stage 3/4: Execute');
  await runExecute(context);

  console.log('[CEO Loop] Stage 4/4: Learn');
  await runLearn(context);

  console.log('[CEO Loop] Complete.');
}

main().catch(console.error);

async function main() {
  await runCEOLoop();
}
