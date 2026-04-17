// src/components/timeline/PatientTimeline.tsx
'use client';

import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { FileText, Pill, ScrollText, Stethoscope } from 'lucide-react';

const eventIcons = {
  CONSULTATION: Stethoscope,
  PRESCRIPTION: Pill,
  CERTIFICATE: ScrollText,
  NOTE: FileText,
};

export const PatientTimeline = ({ events }: { events: any[] }) => {
  const sortedEvents = [...events].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="flow-root">
      <ul role="list" className="-mb-8">
        {sortedEvents.map((event, eventIdx) => {
          const Icon = eventIcons[event.type] || FileText;
          return (
            <li key={event.id}>
              <div className="relative pb-8">
                {eventIdx !== sortedEvents.length - 1 ? (
                  <span className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true" />
                ) : null}
                <div className="relative flex space-x-3">
                  <div>
                    <span className="h-8 w-8 rounded-full bg-blue-50 flex items-center justify-center ring-8 ring-white">
                      <Icon className="h-5 w-5 text-blue-600" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                    <div>
                      <p className="text-sm text-gray-500">
                        {event.title}{' '}
                        <span className="font-medium text-gray-900">
                          {event.description}
                        </span>
                      </p>
                    </div>
                    <div className="whitespace-nowrap text-right text-sm text-gray-500">
                      <time dateTime={event.date}>
                        {format(new Date(event.date), 'dd MMM yyyy', { locale: fr })}
                      </time>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};