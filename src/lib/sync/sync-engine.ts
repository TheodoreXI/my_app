import { getPendingSyncItems, markItemSynced } from './queue';

export async function processSyncQueue() {
  if (typeof window === 'undefined' || !navigator.onLine) return;

  const pendingItems = await getPendingSyncItems();
  if (pendingItems.length === 0) return;

  console.log(`Syncing ${pendingItems.length} items...`);

  for (const item of pendingItems) {
    try {
      let endpoint = `/api/sync/${item.model}`;
      let method = 'POST';
      if (item.type === 'UPDATE') method = 'PUT';
      if (item.type === 'DELETE') method = 'DELETE';

      const response = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item.data),
      });

      if (response.ok) {
        await markItemSynced(item.id!);
      } else {
        console.error('Sync failed for item:', item, await response.text());
      }
    } catch (error) {
      console.error('Network error during sync:', error);
      // Will retry next time
    }
  }
}

// Setup listeners
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    processSyncQueue();
  });

  // Periodic sync every 5 minutes
  setInterval(() => {
    processSyncQueue();
  }, 5 * 60 * 1000);

  // Initial sync on load
  processSyncQueue();
}