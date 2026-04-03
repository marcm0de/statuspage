'use client';

import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { useStatusStore } from '@/lib/store';
import { getSeverityColor, getIncidentStatusColor } from '@/lib/utils';

export function IncidentTimeline() {
  const { incidents, services } = useStatusStore();
  const activeIncidents = incidents.filter((i) => i.status !== 'resolved');
  const resolvedIncidents = incidents.filter((i) => i.status === 'resolved').slice(0, 5);

  if (incidents.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        No incidents reported. All systems running smoothly!
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {activeIncidents.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
            Active Incidents
          </h3>
          <div className="space-y-4">
            {activeIncidents.map((incident, i) => {
              const service = services.find((s) => s.id === incident.serviceId);
              return (
                <motion.div
                  key={incident.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-4"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">{incident.title}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {service?.name} · {format(new Date(incident.createdAt), 'MMM d, yyyy HH:mm')}
                      </p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full border font-medium ${getSeverityColor(incident.severity)}`}>
                      {incident.severity}
                    </span>
                  </div>
                  <div className="mt-3 border-l-2 border-gray-200 dark:border-gray-700 pl-4 space-y-3">
                    {incident.updates.map((update) => (
                      <div key={update.id}>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-semibold uppercase ${getIncidentStatusColor(update.status)}`}>
                            {update.status}
                          </span>
                          <span className="text-xs text-gray-400">
                            {format(new Date(update.createdAt), 'MMM d, HH:mm')}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700 dark:text-gray-300 mt-0.5">{update.message}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {resolvedIncidents.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
            Past Incidents
          </h3>
          <div className="space-y-3">
            {resolvedIncidents.map((incident) => {
              const service = services.find((s) => s.id === incident.serviceId);
              return (
                <div
                  key={incident.id}
                  className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-4 opacity-70"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">{incident.title}</h4>
                      <p className="text-sm text-gray-500">{service?.name} · Resolved {format(new Date(incident.updatedAt), 'MMM d, yyyy')}</p>
                    </div>
                    <span className="text-xs text-green-500 font-medium">Resolved</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
