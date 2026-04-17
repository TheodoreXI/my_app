'use client';

import { useOfflineSync } from '@/hooks/useOfflineSync';
import { Wifi, WifiOff, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export function OfflineIndicator() {
  const { isOnline, isSyncing, lastSync, manualSync } = useOfflineSync();

  return (
    <div className="flex items-center gap-2">
      {isOnline ? (
        <Wifi className="h-4 w-4 text-green-600" />
      ) : (
        <WifiOff className="h-4 w-4 text-red-600" />
      )}
      <span className="text-sm text-muted-foreground">
        {isOnline ? 'En ligne' : 'Hors ligne'}
      </span>
      {lastSync && (
        <span className="text-xs text-muted-foreground">
          Dernière synchro: {format(lastSync, 'HH:mm', { locale: fr })}
        </span>
      )}
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        onClick={manualSync}
        disabled={!isOnline || isSyncing}
      >
        <RefreshCw className={`h-4 w-4 ${isSyncing ? 'animate-spin' : ''}`} />
      </Button>
    </div>
  );
}