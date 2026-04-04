'use client';

import { motion } from 'framer-motion';
import { Service } from '@/lib/types';
import { getStatusDotColor, getStatusLabel, calculateOverallUptime, getUptimeBarColor } from '@/lib/utils';
import { UptimeBadge } from './UptimeBadge';

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const uptime = calculateOverallUptime(service.uptimeHistory, 90);
  const last30 = service.uptimeHistory.slice(-30);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-4"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-2.5 h-2.5 rounded-full ${getStatusDotColor(service.status)} animate-pulse`} />
          <h3 className="font-medium text-gray-900 dark:text-white">{service.name}</h3>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500 dark:text-gray-400">{uptime}% uptime</span>
          <span className={`text-xs px-2 py-0.5 rounded-full ${
            service.status === 'operational' ? 'bg-green-500/10 text-green-500' :
            service.status === 'degraded' ? 'bg-yellow-500/10 text-yellow-500' :
            'bg-red-500/10 text-red-500'
          }`}>
            {getStatusLabel(service.status)}
          </span>
        </div>
      </div>
      {/* 30-day uptime bar chart */}
      <div className="flex gap-[2px] h-8 items-end">
        {last30.map((day, i) => (
          <div
            key={day.date}
            className={`flex-1 rounded-sm ${getUptimeBarColor(day.uptime)} opacity-80 hover:opacity-100 transition-opacity cursor-pointer relative group`}
            style={{ height: `${Math.max(20, day.uptime)}%` }}
          >
            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:block bg-gray-900 dark:bg-gray-700 text-white text-xs rounded px-2 py-1 whitespace-nowrap z-10">
              {day.date}: {day.uptime}%
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-1 text-xs text-gray-400">
        <span>30 days ago</span>
        <span>Today</span>
      </div>

      <UptimeBadge service={service} />
    </motion.div>
  );
}
