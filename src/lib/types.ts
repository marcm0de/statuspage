export type ServiceStatus = 'operational' | 'degraded' | 'down';

export interface Service {
  id: string;
  name: string;
  url: string;
  checkInterval: number; // minutes
  status: ServiceStatus;
  uptimeHistory: DayUptime[]; // 90 days
  createdAt: string;
}

export interface DayUptime {
  date: string; // YYYY-MM-DD
  uptime: number; // 0-100
  status: ServiceStatus;
}

export interface Incident {
  id: string;
  title: string;
  serviceId: string;
  status: 'investigating' | 'identified' | 'monitoring' | 'resolved';
  severity: 'minor' | 'major' | 'critical';
  createdAt: string;
  updatedAt: string;
  updates: IncidentUpdate[];
}

export interface IncidentUpdate {
  id: string;
  message: string;
  status: 'investigating' | 'identified' | 'monitoring' | 'resolved';
  createdAt: string;
}
