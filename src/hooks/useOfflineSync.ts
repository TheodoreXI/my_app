'use client';

import { useState, useEffect } from 'react';
import { processSyncQueue } from '@/lib/sync/sync-engine';

export function useOfflineSync() {
  const [isOnline, setIsOnline] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<Date | null>(null);

  useEffect(() => {
    setIsOnline(navigator.onLine);

    const handleOnline = async () => {
      setIsOnline(true);
      setIsSyncing(true);
      await processSyncQueue();
      setLastSync(new Date());
      setIsSyncing(false);
    };

    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const manualSync = async () => {
    if (!isOnline) return;
    setIsSyncing(true);
    await processSyncQueue();
    setLastSync(new Date());
    setIsSyncing(false);
  };

  return { isOnline, isSyncing, lastSync, manualSync };
} 