// ==============================================================================
// PADDOCK LIVE RACE INTELLIGENCE — PERSISTENT DATA WORKER ENTRY POINT
// Independent daemon process designed for deployment outside Vercel
// (Railway, Render, Fly.io, DigitalOcean, or Linux VPS)
// ==============================================================================

import { OpenF1Provider } from './adapters/openf1';
import { IngestionEngine } from './ingestionEngine';

console.log('================================================================');
console.log('🏁 PADDOCK LIVE RACE INTELLIGENCE — INGESTION WORKER 🏁');
console.log('================================================================');
console.log(`Node.js Version: ${process.version}`);
console.log(`Environment: ${process.env.NODE_ENV || 'production'}`);
console.log(`Supabase URL: ${process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL ? 'Configured' : 'Missing'}`);
console.log(`Service Role Key: ${process.env.SUPABASE_SERVICE_ROLE_KEY ? 'Configured' : 'Missing'}`);

const provider = new OpenF1Provider();
const engine = new IngestionEngine(provider);

// Graceful process shutdown handlers
const shutdown = (signal: string) => {
  console.log(`\n[Worker] Received ${signal}. Gracefully stopping ingestion engine...`);
  engine.stop();
  setTimeout(() => {
    console.log('[Worker] Exiting process.');
    process.exit(0);
  }, 1000);
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

engine.start().catch((err) => {
  console.error('[Worker Fatal Error]:', err);
  process.exit(1);
});
