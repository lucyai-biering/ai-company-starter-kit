// CEO Loop — Plan Stage
//
// Identify the highest-leverage action.
// Break it into tasks with owners and deadlines.

import { getTasks } from '../paperclip/client.js';
import type { LoopContext } from './ceo-daily-loop.js';

export async function runPlan(context: LoopContext): Promise<void> {
  console.log('[Plan] Identifying top action item...');

  const openTasks = await getTasks({ status: 'todo' });

  if (openTasks.length === 0) {
    console.log('[Plan] No open tasks. Company is clear.');
    return;
  }

  // Simple prioritization: pick the first open task as highest priority
  // In production, this would use a more sophisticated scoring system
  const topTask = openTasks[0];

  console.log(`[Plan] Top action: ${topTask.id} — ${topTask.title}`);
  console.log(`[Plan] Breaking into subtasks...`);

  // In production: break the task into actionable subtasks
  // and create Paperclip subtasks assigned to the appropriate agent

  return;
}
