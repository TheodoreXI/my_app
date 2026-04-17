import { getDB } from '@/lib/db/idb';

export async function addToSyncQueue(operation: {
  type: 'CREATE' | 'UPDATE' | 'DELETE';
  model: 'patient' | 'consultation' | 'prescription' | 'certificate';
  data: any;
}) {
  const db = await getDB();
  await db.add('sync-queue', {
    ...operation,
    timestamp: new Date().toISOString(),
    synced: false,
  });
}

export async function getPendingSyncItems() {
  const db = await getDB();
  const items = await db.getAll('sync-queue');
  return items.filter(item => !item.synced);
}

export async function markItemSynced(id: number) {
  const db = await getDB();
  const tx = db.transaction('sync-queue', 'readwrite');
  const item = await tx.store.get(id);
  if (item) {
    item.synced = true;
    await tx.store.put(item);
  }
  await tx.done;
}