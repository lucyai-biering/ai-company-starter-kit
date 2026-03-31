// PARA Knowledge Graph — File-based knowledge storage

import { readFile, writeFile, readdir } from 'fs/promises';
import { join } from 'path';
import { parse, stringify } from 'yaml';
import type { AtomicFact, PARACategory } from './schema.js';

const KNOWLEDGE_EXT = '.yaml';

/**
 * Get the path for a PARA category
 */
function categoryPath(baseDir: string, category: PARACategory): string {
  return join(baseDir, 'knowledge', category);
}

/**
 * List all knowledge files in a category
 */
export async function listKnowledgeFiles(
  baseDir: string,
  category: PARACategory
): Promise<string[]> {
  const dir = categoryPath(baseDir, category);
  const files = await readdir(dir).catch(() => []);
  return files.filter((f) => f.endsWith(KNOWLEDGE_EXT));
}

/**
 * Read all atomic facts from a category file
 */
export async function readKnowledgeFile(
  baseDir: string,
  category: PARACategory,
  slug: string
): Promise<AtomicFact[]> {
  const filePath = join(categoryPath(baseDir, category), `${slug}${KNOWLEDGE_EXT}`);
  try {
    const content = await readFile(filePath, 'utf-8');
    return parse(content) as AtomicFact[];
  } catch {
    return [];
  }
}

/**
 * Write atomic facts to a category file (append or overwrite)
 */
export async function writeKnowledgeFile(
  baseDir: string,
  category: PARACategory,
  slug: string,
  facts: AtomicFact[]
): Promise<void> {
  const filePath = join(categoryPath(baseDir, category), `${slug}${KNOWLEDGE_EXT}`);
  await writeFile(filePath, stringify(facts), 'utf-8');
}

/**
 * Add a single fact to a knowledge file
 */
export async function addFact(
  baseDir: string,
  category: PARACategory,
  slug: string,
  fact: Omit<AtomicFact, 'id' | 'timestamp'>
): Promise<void> {
  const existing = await readKnowledgeFile(baseDir, category, slug);
  const newFact: AtomicFact = {
    ...fact,
    id: `${category}-${Date.now()}`,
    timestamp: new Date().toISOString(),
  };
  await writeKnowledgeFile(baseDir, category, slug, [...existing, newFact]);
}

/**
 * Query all facts across categories by tag
 */
export async function queryByTag(
  baseDir: string,
  tag: string
): Promise<AtomicFact[]> {
  const categories: PARACategory[] = ['projects', 'areas', 'resources', 'archives'];
  const results: AtomicFact[] = [];

  for (const category of categories) {
    const files = await listKnowledgeFiles(baseDir, category);
    for (const file of files) {
      const slug = file.replace(KNOWLEDGE_EXT, '');
      const facts = await readKnowledgeFile(baseDir, category, slug);
      results.push(...facts.filter((f) => f.tags.includes(tag)));
    }
  }

  return results;
}

/**
 * Query all facts across categories by source
 */
export async function queryBySource(
  baseDir: string,
  source: string
): Promise<AtomicFact[]> {
  const categories: PARACategory[] = ['projects', 'areas', 'resources', 'archives'];
  const results: AtomicFact[] = [];

  for (const category of categories) {
    const files = await listKnowledgeFiles(baseDir, category);
    for (const file of files) {
      const slug = file.replace(KNOWLEDGE_EXT, '');
      const facts = await readKnowledgeFile(baseDir, category, slug);
      results.push(...facts.filter((f) => f.source === source));
    }
  }

  return results;
}
