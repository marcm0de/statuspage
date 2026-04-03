import { ServiceStatus, DayUptime } from './types';

export function getStatusColor(status: ServiceStatus): string {
  switch (status) {
    case 'operational': return 'text-green-500';
    case 'degraded': return 'text-yellow-500';
    case 'down': return 'text-red-500';
  }
}

export function getStatusBg(status: ServiceStatus): string {
  switch (status) {
    case 'operational': return 'bg-green-500';
    case 'degraded': return 'bg-yellow-500';
    case 'down': return 'bg-red-500';
  }
}

export function getStatusDotColor(status: ServiceStatus): string {
  switch (status) {
    case 'operational': return 'bg-green-400';
    case 'degraded': return 'bg-yellow-400';
    case 'down': return 'bg-red-400';
  }
}

export function getStatusLabel(status: ServiceStatus): string {
  switch (status) {
    case 'operational': return 'Operational';
    case 'degraded': return 'Degraded Performance';
    case 'down': return 'Major Outage';
  }
}

export function calculateOverallUptime(history: DayUptime[], days: number = 90): number {
  const slice = history.slice(-days);
  if (slice.length === 0) return 100;
  const avg = slice.reduce((sum, d) => sum + d.uptime, 0) / slice.length;
  return Math.round(avg * 100) / 100;
}

export function getUptimeBarColor(uptime: number): string {
  if (uptime >= 99.5) return 'bg-green-400';
  if (uptime >= 95) return 'bg-yellow-400';
  return 'bg-red-400';
}

export function getSeverityColor(severity: string): string {
  switch (severity) {
    case 'minor': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
    case 'major': return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
    case 'critical': return 'text-red-500 bg-red-500/10 border-red-500/20';
    default: return 'text-gray-500 bg-gray-500/10 border-gray-500/20';
  }
}

export function getIncidentStatusColor(status: string): string {
  switch (status) {
    case 'investigating': return 'text-red-400';
    case 'identified': return 'text-orange-400';
    case 'monitoring': return 'text-blue-400';
    case 'resolved': return 'text-green-400';
    default: return 'text-gray-400';
  }
}
