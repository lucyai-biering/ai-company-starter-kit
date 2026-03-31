// Paperclip Task Coordination Layer — Types

export type TaskStatus = 'todo' | 'in_progress' | 'blocked' | 'in_review' | 'done';

export interface Comment {
  id: string;
  author: string;
  content: string;
  created: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  project: string;
  assignee?: string;
  goal?: string;
  created: string;
  updated: string;
  comments: Comment[];
}

export interface TaskFilter {
  status?: TaskStatus;
  project?: string;
  assignee?: string;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  project: string;
  assignee?: string;
  goal?: string;
}
