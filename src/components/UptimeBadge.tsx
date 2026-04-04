'use client';

import { useState } from 'react';
import { Copy, Check, Code2, ChevronDown, ChevronUp } from 'lucide-react';
import { Service } from '@/lib/types';
import { calculateOverallUptime, getStatusLabel } from '@/lib/utils';

interface Props {
  service: Service;
}

export function UptimeBadge({ service }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const uptime = calculateOverallUptime(service.uptimeHistory, 90);
  const statusLabel = getStatusLabel(service.status);
  const statusColor =
    service.status === 'operational' ? '%2322c55e' :
    service.status === 'degraded' ? '%23eab308' : '%23ef4444';
  const statusColorName =
    service.status === 'operational' ? 'brightgreen' :
    service.status === 'degraded' ? 'yellow' : 'red';

  // Using shields.io for badge generation
  const badgeUrl = `https://img.shields.io/badge/${encodeURIComponent(service.name)}-${uptime}%25%20${encodeURIComponent(statusLabel)}-${statusColorName}`;

  const markdownSnippet = `![${service.name} Status](${badgeUrl})`;
  const htmlSnippet = `<img src="${badgeUrl}" alt="${service.name} Status" />`;
  const bbcodeSnippet = `[img]${badgeUrl}[/img]`;
  const urlSnippet = badgeUrl;

  const snippets = [
    { label: 'Markdown', value: markdownSnippet },
    { label: 'HTML', value: htmlSnippet },
    { label: 'BBCode', value: bbcodeSnippet },
    { label: 'Image URL', value: urlSnippet },
  ];

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="mt-2">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors cursor-pointer"
      >
        <Code2 size={14} />
        <span>Embed Badge</span>
        {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      {expanded && (
        <div className="mt-3 space-y-3 animate-in slide-in-from-top-2">
          {/* Badge Preview */}
          <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-100 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
            <span className="text-xs text-gray-500 dark:text-gray-400">Preview:</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={badgeUrl} alt={`${service.name} status badge`} className="h-5" />
          </div>

          {/* Snippets */}
          <div className="space-y-2">
            {snippets.map(({ label, value }) => (
              <div key={label} className="group">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{label}</span>
                  <button
                    onClick={() => copyToClipboard(value, label)}
                    className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors cursor-pointer"
                  >
                    {copied === label ? (
                      <>
                        <Check size={12} className="text-green-400" />
                        <span className="text-green-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <code className="block text-xs p-2 rounded bg-gray-100 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-mono break-all select-all">
                  {value}
                </code>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
