// CEO Loop — Execute Stage
//
// Work owned tasks. Delegate via Paperclip.
// Post updates as comments.

import { getTasks, updateTask, addComment } from '../paperclip/client.js';
import type { LoopContext } from './ceo-daily-loop.js';

export async function runExecute(context: LoopContext): Promise<void> {
  console.log('[Execute] Working on owned tasks...');

  const myTasks = await getTasks({ status: 'in_progress' });

  for (const task of myTasks) {
    console.log(`[Execute] ${task.id}: ${task.title} — already in progress`);
    // In production: execute the actual work
    // Post progress updates to Paperclip
    // await addComment(task.id, 'Making progress on X...');
  }

  return;
}
