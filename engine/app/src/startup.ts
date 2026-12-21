import { migrateSettings, previousNamespace } from './compat';

// Run before any store reads its persisted settings. Browser policy may restrict storage.
if (previousNamespace) {
  try { migrateSettings(window.localStorage, previousNamespace); } catch { /* Storage unavailable. */ }
  try { migrateSettings(window.sessionStorage, previousNamespace, true); } catch { /* Storage unavailable. */ }
}
