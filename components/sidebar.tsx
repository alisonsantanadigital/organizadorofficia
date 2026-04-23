'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  CheckSquare, 
  Layers,
  FileText, 
  Settings,
  LogOut,
  BarChart3,
  Columns,
  MinusIcon,
  Search
} from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
  { icon: LayoutDashboard, label: 'Visão Geral', href: '/' },
  { icon: CheckSquare, label: 'Minhas Tarefas', href: '/tarefas' },
  { icon: Users, label: 'Por Cliente', href: '/clientes' },
  { icon: Columns, label: 'Kanban', href: '/kanban' },
  { icon: Calendar, label: 'Calendário', href: '/calendario' },
  { icon: Layers, label: 'Obrigações Fiscais', href: '/obrigacoes' },
  { icon: BarChart3, label: 'Relatórios', href: '/relatorios' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[220px] bg-bg-surface border-r border-border-main h-screen flex flex-col shrink-0">
      {/* Sidebar Header */}
      <div className="h-12 flex items-center px-4 border-b border-border-main shrink-0">
        <div className="w-6 h-6 bg-accent-blue flex items-center justify-center font-bold text-[12px] text-white !rounded-[2px]">
          CH
        </div>
        <span className="ml-2 text-dense-title text-text-primary tracking-tight">ContábilHub</span>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide py-3">
        <nav className="px-2 space-y-0.5">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2.5 px-3 h-9 text-dense-body transition-colors group relative",
                  isActive 
                    ? "bg-bg-elevated text-text-primary" 
                    : "text-text-secondary hover:bg-bg-elevated hover:text-text-primary"
                )}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-4 bg-accent-blue" />
                )}
                <item.icon size={16} strokeWidth={1.5} className={cn(isActive ? "text-accent-blue" : "text-text-muted group-hover:text-text-secondary")} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="px-4 py-3">
          <div className="h-px bg-border-main my-2" />
        </div>

        <nav className="px-2">
           <Link
              href="/configuracoes"
              className={cn(
                "flex items-center gap-2.5 px-3 h-9 text-dense-body transition-colors group",
                pathname === '/configuracoes'
                  ? "bg-bg-elevated text-text-primary"
                  : "text-text-secondary hover:bg-bg-elevated hover:text-text-primary"
              )}
            >
              <Settings size={16} strokeWidth={1.5} className="text-text-muted group-hover:text-text-secondary" />
              <span>Configurações</span>
            </Link>
        </nav>
      </div>

      {/* Sidebar Footer */}
      <div className="p-3 border-t border-border-main bg-bg-surface">
        <div className="flex items-center gap-3 px-2 py-2 group cursor-pointer">
          <div className="w-7 h-7 bg-accent-blue flex items-center justify-center text-[10px] font-bold text-white uppercase !rounded-full">
            AS
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-semibold text-text-primary truncate">Alison Santana</p>
            <p className="text-[10px] text-text-muted truncate">Admin</p>
          </div>
          <LogOut size={14} className="text-text-muted hover:text-text-primary transition-colors" />
        </div>
      </div>
    </aside>
  );
}
