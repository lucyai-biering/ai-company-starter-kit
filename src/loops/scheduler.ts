// Loop Scheduler — Run daily cron loops
//
// Usage: npm run loop:scheduler

import cron from 'node-cron';
import { runCEOLoop } from './ceo-daily-loop.js';

console.log('[Scheduler] Starting AI Company OS loop scheduler...');

// CEO Daily Loop — Mon-Fri 9am Berlin time (CET/CEST)
cron.schedule('0 9 * * 1-5', async () => {
  console.log('[Scheduler] Triggering CEO daily loop...');
  try {
    await runCEOLoop();
  } catch (err) {
    console.error('[Scheduler] CEO loop failed:', err);
  }
});

console.log('[Scheduler] CEO loop scheduled: Mon-Fri 9:00 AM Berlin time');
console.log('[Scheduler] Loop scheduler running. Press Ctrl+C to stop.');
