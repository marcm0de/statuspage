'use client';

import { useStatusStore } from '@/lib/store';
import { OverallStatus } from '@/components/OverallStatus';
import { ServiceCard } from '@/components/ServiceCard';
import { IncidentTimeline } from '@/components/IncidentTimeline';

export default function Home() {
  const services = useStatusStore((s) => s.services);

  return (
    <div className="space-y-8">
      <OverallStatus />

      <section>
        <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
          Services
        </h2>
        <div className="space-y-3">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
          Incidents
        </h2>
        <IncidentTimeline />
      </section>
    </div>
  );
}
