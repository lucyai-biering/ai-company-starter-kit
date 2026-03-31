// Paperclip CLI — Interact with the task coordination layer from the command line

import { parseArgs } from 'util';
import { getTasks, createTask, updateTask, closeTask } from './client.js';
import type { TaskStatus } from './types.js';

const { values, positionals } = parseArgs({
  args: process.argv.slice(2),
  options: {
    project: { type: 'string', short: 'p', default: 'default' },
    assignee: { type: 'string', short: 'a' },
    status: { type: 'string', short: 's' },
  },
  allowPositionals: true,
});

async function main() {
  const command = positionals[0];

  switch (command) {
    case 'list': {
      const filter: { project?: string; assignee?: string; status?: TaskStatus } = {};
      if (values.project) filter.project = values.project;
      if (values.assignee) filter.assignee = values.assignee;
      if (values.status) filter.status = values.status as TaskStatus;

      const tasks = await getTasks(filter);
      console.log(`\nTasks (${tasks.length}):\n`);
      for (const task of tasks) {
        console.log(`[${task.id}] ${task.title}`);
        console.log(`  Status: ${task.status} | Project: ${task.project} | Assignee: ${task.assignee ?? 'unassigned'}`);
        if (task.comments.length > 0) {
          const last = task.comments[task.comments.length - 1];
          console.log(`  Last comment: ${last.content.slice(0, 80)}...`);
        }
        console.log();
      }
      break;
    }

    case 'create': {
      const title = positionals[1];
      if (!title) {
        console.error('Usage: paperclip create "Task title" [--project name] [--assignee name]');
        process.exit(1);
      }
      const task = await createTask({
        title,
        project: values.project,
        assignee: values.assignee,
      });
      console.log(`✓ Created task ${task.id}: ${task.title}`);
      break;
    }

    case 'close': {
      const id = positionals[1];
      if (!id) {
        console.error('Usage: paperclip close <task-id>');
        process.exit(1);
      }
      await closeTask(id);
      console.log(`✓ Closed task ${id}`);
      break;
    }

    case 'update': {
      const id = positionals[1];
      const newStatus = positionals[2] as TaskStatus;
      if (!id || !newStatus) {
        console.error('Usage: paperclip update <task-id> <status>');
        process.exit(1);
      }
      await updateTask(id, { status: newStatus });
      console.log(`✓ Updated task ${id} → ${newStatus}`);
      break;
    }

    default:
      console.log(`Usage: paperclip <command> [args]

Commands:
  list [--project p] [--assignee a] [--status s]   List tasks
  create "Title" [--project p] [--assignee a]        Create a task
  close <task-id>                                    Close a task
  update <task-id> <status>                          Update task status
`);
  }
}

main().catch(console.error);
