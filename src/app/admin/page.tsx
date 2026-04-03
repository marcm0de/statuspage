'use client';

import { ServiceManager } from '@/components/admin/ServiceManager';
import { IncidentManager } from '@/components/admin/IncidentManager';

export default function AdminPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Panel</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage services and incidents</p>
      </div>
      <ServiceManager />
      <IncidentManager />
    </div>
  );
}
