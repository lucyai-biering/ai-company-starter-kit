// Memory Write CLI — Add facts to the PARA knowledge graph

import { parseArgs } from 'util';
import { addFact } from './para.js';
import type { PARACategory } from './schema.js';

const { values } = parseArgs({
  args: process.argv.slice(2),
  options: {
    fact: { type: 'string' },
    category: { type: 'string', short: 'c', default: 'projects' },
    slug: { type: 'string', short: 's' },
    tags: { type: 'string', short: 't' },
    source: { type: 'string', default: 'cli' },
    dir: { type: 'string', default: './workspace/memory' },
  },
});

async function main() {
  const { fact, category, slug, tags, source, dir } = values;

  if (!fact || !slug) {
    console.error(
      'Usage: npm run memory:write -- --fact "Your fact" --slug your-slug [--category projects] [--tags tag1,tag2]'
    );
    process.exit(1);
  }

  const validCategories: PARACategory[] = ['projects', 'areas', 'resources', 'archives'];
  if (!validCategories.includes(category as PARACategory)) {
    console.error(`Category must be one of: ${validCategories.join(', ')}`);
    process.exit(1);
  }

  await addFact(dir, category as PARACategory, slug, {
    fact,
    source,
    tags: tags ? tags.split(',').map((t: string) => t.trim()) : [],
  });

  console.log(`✓ Fact added to ${category}/${slug}`);
}

main().catch(console.error);
