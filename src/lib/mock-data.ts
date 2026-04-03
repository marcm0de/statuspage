import { Service, Incident, DayUptime, ServiceStatus } from './types';
import { format, subDays } from 'date-fns';

function generateUptimeHistory(days: number, reliability: number): DayUptime[] {
  const history: DayUptime[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = format(subDays(new Date(), i), 'yyyy-MM-dd');
    const rand = Math.random();
    let uptime: number;
    let status: ServiceStatus;

    if (rand > 1 - reliability) {
      uptime = 99.5 + Math.random() * 0.5;
      status = 'operational';
    } else if (rand > 0.02) {
      uptime = 95 + Math.random() * 4.5;
      status = 'degraded';
    } else {
      uptime = 80 + Math.random() * 15;
      status = 'down';
    }

    history.push({ date, uptime: Math.round(uptime * 100) / 100, status });
  }
  return history;
}

export const mockServices: Service[] = [
  {
    id: '1',
    name: 'API Server',
    url: 'https://api.example.com/health',
    checkInterval: 1,
    status: 'operational',
    uptimeHistory: generateUptimeHistory(90, 0.95),
    createdAt: '2025-12-01T00:00:00Z',
  },
  {
    id: '2',
    name: 'Web Application',
    url: 'https://app.example.com',
    checkInterval: 5,
    status: 'operational',
    uptimeHistory: generateUptimeHistory(90, 0.92),
    createdAt: '2025-12-01T00:00:00Z',
  },
  {
    id: '3',
    name: 'Database Cluster',
    url: 'https://db.example.com/status',
    checkInterval: 1,
    status: 'degraded',
    uptimeHistory: generateUptimeHistory(90, 0.88),
    createdAt: '2025-12-15T00:00:00Z',
  },
  {
    id: '4',
    name: 'CDN',
    url: 'https://cdn.example.com/ping',
    checkInterval: 5,
    status: 'operational',
    uptimeHistory: generateUptimeHistory(90, 0.98),
    createdAt: '2026-01-01T00:00:00Z',
  },
  {
    id: '5',
    name: 'Email Service',
    url: 'https://mail.example.com/health',
    checkInterval: 10,
    status: 'down',
    uptimeHistory: generateUptimeHistory(90, 0.85),
    createdAt: '2026-01-10T00:00:00Z',
  },
];

export const mockIncidents: Incident[] = [
  {
    id: '1',
    title: 'Email Service Outage',
    serviceId: '5',
    status: 'investigating',
    severity: 'critical',
    createdAt: '2026-04-03T14:00:00Z',
    updatedAt: '2026-04-03T15:30:00Z',
    updates: [
      {
        id: 'u1',
        message: 'We are investigating reports of email delivery failures.',
        status: 'investigating',
        createdAt: '2026-04-03T14:00:00Z',
      },
      {
        id: 'u2',
        message: 'The issue has been identified as a configuration error in the mail relay.',
        status: 'identified',
        createdAt: '2026-04-03T14:45:00Z',
      },
    ],
  },
  {
    id: '2',
    title: 'Database Latency Spike',
    serviceId: '3',
    status: 'monitoring',
    severity: 'major',
    createdAt: '2026-04-02T09:00:00Z',
    updatedAt: '2026-04-02T12:00:00Z',
    updates: [
      {
        id: 'u3',
        message: 'Elevated query latency detected on primary database cluster.',
        status: 'investigating',
        createdAt: '2026-04-02T09:00:00Z',
      },
      {
        id: 'u4',
        message: 'Root cause identified: connection pool exhaustion under heavy load.',
        status: 'identified',
        createdAt: '2026-04-02T10:00:00Z',
      },
      {
        id: 'u5',
        message: 'Fix deployed. Monitoring for stability.',
        status: 'monitoring',
        createdAt: '2026-04-02T11:30:00Z',
      },
    ],
  },
  {
    id: '3',
    title: 'API Intermittent 503 Errors',
    serviceId: '1',
    status: 'resolved',
    severity: 'minor',
    createdAt: '2026-03-28T16:00:00Z',
    updatedAt: '2026-03-28T18:00:00Z',
    updates: [
      {
        id: 'u6',
        message: 'Some users reporting intermittent 503 errors on API endpoints.',
        status: 'investigating',
        createdAt: '2026-03-28T16:00:00Z',
      },
      {
        id: 'u7',
        message: 'Issue resolved after scaling up worker processes.',
        status: 'resolved',
        createdAt: '2026-03-28T18:00:00Z',
      },
    ],
  },
];
