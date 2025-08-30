// Polyfill indexedDB for Node processes that may require it during SSR/dev startup.
// Use by running Node with: node -r ./scripts/polyfill-indexeddb.cjs ...
// This uses fake-indexeddb's auto polyfill which sets globalThis.indexedDB and IDBKeyRange
try {
  require('fake-indexeddb/auto')
} catch (e) {
  // If the dev environment doesn't have fake-indexeddb installed, fail silently.
  // Tests that need it should ensure the package is installed (it's in devDependencies).
}
// Simple Node preload to provide indexedDB in the Node global using fake-indexeddb
// This file is intended to be required with `node -r ./scripts/polyfill-indexeddb.cjs`.
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const FDB = require('fake-indexeddb');
  if (typeof globalThis !== 'undefined') {
    globalThis.indexedDB = FDB;
  }
  if (typeof global !== 'undefined') {
    global.indexedDB = FDB;
  }
} catch (e) {
  // ignore if fake-indexeddb isn't installed
}
