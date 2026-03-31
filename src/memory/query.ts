// Memory Query CLI — Query the PARA knowledge graph

import { parseArgs } from 'util';
import { queryByTag, queryBySource } from './para.js';

const { values } = parseArgs({
  args: process.argv.slice(2),
  options: {
    tag: { type: 'string', short: 't' },
    source: { type: 'string', short: 's' },
    dir: { type: 'string', default: './workspace/memory' },
  },
});

async function main() {
  const { tag, source, dir } = values;

  if (!tag && !source) {
    console.error('Usage: npm run memory:query -- --tag <tag> | --source <source>');
    process.exit(1);
  }

  if (tag) {
    console.log(`\nQuerying knowledge graph for tag: #${tag}\n`);
    const results = await queryByTag(dir, tag);
    console.log(`Found ${results.length} fact(s):\n`);
    for (const fact of results) {
      console.log(`[${fact.timestamp}] (${fact.source})`);
      console.log(`  ${fact.fact}`);
      console.log(`  Tags: ${fact.tags.join(', ')}\n`);
    }
  }

  if (source) {
    console.log(`\nQuerying knowledge graph for source: ${source}\n`);
    const results = await queryBySource(dir, source);
    console.log(`Found ${results.length} fact(s):\n`);
    for (const fact of results) {
      console.log(`[${fact.timestamp}]`);
      console.log(`  ${fact.fact}`);
      console.log(`  Tags: ${fact.tags.join(', ')}\n`);
    }
  }
}

main().catch(console.error);
