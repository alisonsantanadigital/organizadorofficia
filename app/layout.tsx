import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Sidebar } from '@/components/sidebar';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'ContábilHub - Organizador de Tarefas',
  description: 'Sistema completo de gestão de tarefas e obrigações fiscais.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body suppressHydrationWarning className="font-sans antialiased bg-bg-primary text-text-primary h-screen overflow-hidden">
        <div className="flex h-full w-full">
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0 bg-bg-primary">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
