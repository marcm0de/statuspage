'use client';

import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import { useStatusStore } from '@/lib/store';

export function OverallStatus() {
  const services = useStatusStore((s) => s.services);

  const hasDown = services.some((s) => s.status === 'down');
  const hasDegraded = services.some((s) => s.status === 'degraded');

  let icon, label, bg;
  if (hasDown) {
    icon = <XCircle className="w-6 h-6" />;
    label = 'Major System Outage';
    bg = 'bg-red-500';
  } else if (hasDegraded) {
    icon = <AlertTriangle className="w-6 h-6" />;
    label = 'Partial System Outage';
    bg = 'bg-yellow-500';
  } else {
    icon = <CheckCircle className="w-6 h-6" />;
    label = 'All Systems Operational';
    bg = 'bg-green-500';
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${bg} rounded-lg p-4 text-white flex items-center gap-3`}
    >
      {icon}
      <span className="text-lg font-semibold">{label}</span>
    </motion.div>
  );
}
