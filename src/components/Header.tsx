'use client';

import { Sun, Moon, Shield } from 'lucide-react';
import { useStatusStore } from '@/lib/store';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Header() {
  const { theme, toggleTheme } = useStatusStore();
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <header className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-green-500" />
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">StatusPage</h1>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href={isAdmin ? '/' : '/admin'}
            className="text-sm px-3 py-1.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            {isAdmin ? 'Public View' : 'Admin'}
          </Link>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
