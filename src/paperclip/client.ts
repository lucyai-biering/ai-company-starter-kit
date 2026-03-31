// Paperclip Client — AI-native task coordination

import axios from 'axios';
import type { Task, TaskFilter, CreateTaskInput, TaskStatus } from './types.js';

const PAPERCLIP_URL = process.env.PAPERCLIP_URL ?? 'http://127.0.0.1:3100';
const PAPERCLIP_API_KEY = process.env.PAPERCLIP_API_KEY ?? '';

const client = axios.create({
  baseURL: PAPERCLIP_URL,
  headers: {
    'Content-Type': 'application/json',
    ...(PAPERCLIP_API_KEY && { 'X-API-Key': PAPERCLIP_API_KEY }),
  },
});

/**
 * Get tasks matching a filter
 */
export async function getTasks(filter: TaskFilter = {}): Promise<Task[]> {
  const { data } = await client.get('/api/tasks', { params: filter });
  return data;
}

/**
 * Get a single task by ID
 */
export async function getTask(id: string): Promise<Task> {
  const { data } = await client.get(`/api/tasks/${id}`);
  return data;
}

/**
 * Update a task
 */
export async function updateTask(id: string, patch: Partial<Task>): Promise<void> {
  await client.patch(`/api/tasks/${id}`, patch);
}

/**
 * Create a new task
 */
export async function createTask(input: CreateTaskInput): Promise<Task> {
  const { data } = await client.post('/api/tasks', input);
  return data;
}

/**
 * Add a comment to a task
 */
export async function addComment(taskId: string, content: string): Promise<void> {
  await client.post(`/api/tasks/${taskId}/comments`, { content });
}

/**
 * Checkout a task (mark in_progress)
 */
export async function checkoutTask(id: string): Promise<void> {
  await updateTask(id, { status: 'in_progress' });
}

/**
 * Close a task (mark done)
 */
export async function closeTask(id: string, note?: string): Promise<void> {
  await updateTask(id, { status: 'done' });
  if (note) {
    await addComment(id, `✓ Closed: ${note}`);
  }
}

/**
 * Get my assigned tasks (for agent heartbeat)
 */
export async function getMyTasks(assignee: string, status?: TaskStatus): Promise<Task[]> {
  return getTasks({ assignee, status });
}
