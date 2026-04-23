'use client';

import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Calendar as CalendarIcon,
  ChevronDown,
  Layers,
  Building2,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function CalendarioPage() {
  const [currentDate] = useState(new Date(2026, 3, 23));
  const weekDays = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB'];

  return (
    <div className="flex flex-col h-full grow">
      {/* Header */}
      <header className="h-12 border-b border-border-main flex items-center justify-between px-4 bg-bg-primary shrink-0 relative z-20">
        <div className="flex items-center gap-4">
          <h1 className="text-dense-title text-text-primary uppercase tracking-tight">Calendário Fiscal</h1>
          <div className="flex bg-bg-surface border border-border-main p-0.5 !rounded-none">
            <button className="px-3 h-7 bg-bg-elevated text-accent-blue text-[11px] font-bold uppercase tracking-widest !rounded-none">Mês</button>
            <button className="px-3 h-7 text-text-muted hover:text-text-secondary text-[11px] font-bold uppercase tracking-widest !rounded-none">Semana</button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 border border-border-main p-0.5">
             <button className="p-1 hover:bg-bg-elevated text-text-muted hover:text-text-primary"><ChevronLeft size={14} /></button>
             <span className="text-[12px] font-bold text-text-primary px-2">Abril 2026</span>
             <button className="p-1 hover:bg-bg-elevated text-text-muted hover:text-text-primary"><ChevronRight size={14} /></button>
          </div>
          <button className="flex items-center gap-1.5 px-3 h-8 bg-accent-blue text-white text-dense-body font-bold uppercase tracking-widest hover:opacity-90">
            <Plus size={14} />
            <span>Obrigação</span>
          </button>
        </div>
      </header>

      {/* Calendar Grid Container */}
      <main className="flex-1 overflow-hidden flex flex-col p-4">
         <div className="flex-1 border border-border-main bg-bg-surface flex flex-col">
            {/* Days Header */}
            <div className="grid grid-cols-7 border-b border-border-main bg-bg-elevated/30">
               {weekDays.map(day => (
                 <div key={day} className="h-8 flex items-center justify-center text-dense-label text-text-muted border-r last:border-0 border-border-main">
                   {day}
                 </div>
               ))}
            </div>

            {/* Grid Cells */}
            <div className="flex-1 grid grid-cols-7 grid-rows-5 divide-x divide-y divide-border-main">
               {Array.from({ length: 35 }).map((_, i) => {
                 const day = i - 2; // Offset for April 2026 starting on Wednesday
                 const isToday = day === 23;
                 const isOutside = day < 1 || day > 30;

                 return (
                   <div key={i} className={cn(
                     "p-2 bg-bg-surface hover:bg-bg-elevated transition-colors relative min-h-[100px]",
                     isOutside && "opacity-20 bg-bg-primary/50"
                   )}>
                      <div className="flex justify-between items-start mb-1">
                         <span className={cn(
                           "text-[12px] font-bold leading-none",
                           isToday ? "text-accent-blue" : "text-text-secondary"
                         )}>
                            {isOutside ? (day < 1 ? 31 + day : day - 30) : day}
                         </span>
                         {isToday && <div className="w-1.5 h-1.5 bg-accent-blue !rounded-full shadow-[0_0_4px_#388BFD]" />}
                      </div>

                      {/* Mock Events (Only for visible days) */}
                      {!isOutside && day === 23 && (
                        <div className="space-y-1 mt-2">
                           <div className="px-1.5 py-0.5 bg-accent-red/10 border-l-2 border-accent-red text-[9px] font-bold text-accent-red truncate uppercase tracking-tighter">
                              DCTF Mensal - Tech...
                           </div>
                           <div className="px-1.5 py-0.5 bg-accent-yellow/10 border-l-2 border-accent-yellow text-[9px] font-bold text-accent-yellow truncate uppercase tracking-tighter">
                              ISS - Clínica S...
                           </div>
                        </div>
                      )}

                      {!isOutside && day === 15 && (
                        <div className="px-1.5 py-0.5 bg-accent-purple/10 border-l-2 border-accent-purple text-[9px] font-bold text-accent-purple truncate uppercase tracking-tighter">
                           Encerramento Trimestral
                        </div>
                      )}

                      {!isOutside && day === 5 && (
                        <div className="px-1.5 py-0.5 bg-accent-green/10 border-l-2 border-accent-green text-[9px] font-bold text-accent-green truncate uppercase tracking-tighter">
                           Folha de Pagamento
                        </div>
                      )}
                   </div>
                 );
               })}
            </div>
         </div>

         {/* Calendar Footer / Legend */}
         <div className="h-10 flex items-center gap-6 px-4 bg-bg-surface border-x border-b border-border-main mt-auto">
            <span className="text-dense-label text-text-muted">Esferas:</span>
            {[
              { label: 'Federal', color: 'bg-accent-red' },
              { label: 'Estadual', color: 'bg-accent-blue' },
              { label: 'Municipal', color: 'bg-accent-yellow' },
              { label: 'Interno', color: 'bg-accent-purple' },
            ].map(l => (
              <div key={l.label} className="flex items-center gap-2">
                 <div className={cn("w-2 h-2 !rounded-none", l.color)} />
                 <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">{l.label}</span>
              </div>
            ))}
         </div>
      </main>
    </div>
  );
}
