// CEO Loop — Review Stage
//
// Check Paperclip queue, memory, yesterday's progress.
// Synthesize what's open, blocked, and new.

import { getTasks } from '../paperclip/client.js';
import type { LoopContext } from './ceo-daily-loop.js';

export async function runReview(context: LoopContext): Promise<void> {
  console.log('[Review] Checking task queue...');

  // Get open tasks across all projects
  const openTasks = await getTasks({ status: 'todo' });
  const inProgressTasks = await getTasks({ status: 'in_progress' });
  const blockedTasks = await getTasks({ status: 'blocked' });

  console.log(`  Open: ${openTasks.length} | In Progress: ${inProgressTasks.length} | Blocked: ${blockedTasks.length}`);

  // Check memory for yesterday's notes
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayFile = `${yesterday.toISOString().split('T')[0]}.md`;

  console.log(`[Review] Yesterday's progress: ${context.memory.dailyDir}/${yesterdayFile}`);

  // Identify blockers
  if (blockedTasks.length > 0) {
    console.log('[Review] ⚠️ Blocked tasks detected:');
    for (const task of blockedTasks) {
      console.log(`  - ${task.id}: ${task.title}`);
    }
  }

  return;
}
