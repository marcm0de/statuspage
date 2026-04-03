import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Header } from '@/components/Header';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'StatusPage - Service Status Monitor',
  description: 'Self-hosted status page for monitoring your services',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-gray-50 dark:bg-gray-950 min-h-screen`}>
        <ThemeProvider>
          <Header />
          <main className="max-w-5xl mx-auto px-4 py-6">
            {children}
          </main>
          <footer className="border-t border-gray-200 dark:border-gray-800 py-6 mt-12">
            <div className="max-w-5xl mx-auto px-4 flex items-center justify-between text-sm text-gray-500">
              <span>Powered by StatusPage</span>
              <div className="flex items-center gap-4">
                <a href="/rss" className="hover:text-gray-700 dark:hover:text-gray-300">RSS Feed</a>
              </div>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
