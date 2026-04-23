'use client';

import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  Filter, 
  ChevronDown, 
  MoreHorizontal, 
  CheckCircle2, 
  Columns, 
  Calendar as CalendarIcon,
  List,
  Bell,
  Clock,
  Tag
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { TaskDetailPanel } from '@/components/task-detail-panel';

type ViewMode = 'agenda' | 'kanban' | 'calendar';

const tasksData = [
  { id: '1', title: 'Calculo de DAS - Optante Simples', client: 'Padaria Silva LTDA', due: '20/04/2026', priority: 'critical', status: 'pending', type: 'Fiscal' },
  { id: '2', title: 'Conciliação Bancária Trimestral', client: 'Tech Solutions SA', due: '21/04/2026', priority: 'medium', status: 'in_progress', type: 'Contábil' },
  { id: '3', title: 'Admissão de Novo Funcionário', client: 'Mercado Preço Bom', due: '22/04/2026', priority: 'low', status: 'pending', type: 'RH' },
  { id: '4', title: 'Revisão de ICMS/ST Notas', client: 'Indústria Metalúrgica', due: '19/04/2026', priority: 'critical', status: 'pending', type: 'Fiscal' },
  { id: '5', title: 'Provisionamento de Décimo Terceiro', client: 'Clínica Sorriso', due: '05/05/2026', priority: 'medium', status: 'pending', type: 'RH' },
];

export default function TarefasPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('agenda');
  const [selectedTask, setSelectedTask] = useState<any>(null);

  return (
    <div className="flex flex-col h-full grow">
      {/* Header */}
      <header className="h-12 border-b border-border-main flex items-center justify-between px-4 bg-bg-primary shrink-0 relative z-20">
        <div className="flex items-center gap-4">
          <h1 className="text-dense-title text-text-primary">Minhas Tarefas</h1>
          
          <div className="flex bg-bg-surface border border-border-main p-0.5 !rounded-[2px]">
            {[
              { id: 'agenda', icon: List, label: 'Lista' },
              { id: 'kanban', icon: Columns, label: 'Kanban' },
              { id: 'calendar', icon: CalendarIcon, label: 'Agenda' },
            ].map(v => (
              <button
                key={v.id}
                onClick={() => setViewMode(v.id as any)}
                className={cn(
                  "flex items-center gap-1.5 px-3 h-7 text-[11px] font-bold uppercase tracking-widest transition-colors !rounded-[2px]",
                  viewMode === v.id ? "bg-bg-elevated text-accent-blue" : "text-text-muted hover:text-text-secondary"
                )}
              >
                <v.icon size={12} />
                <span>{v.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-muted" size={12} />
            <input 
              type="text" 
              placeholder="Pesquisar..."
              className="h-8 pl-8 pr-3 bg-bg-surface border border-border-main text-dense-body w-48 text-text-primary placeholder:text-text-muted focus:border-accent-blue transition-colors"
            />
          </div>

          <button className="flex items-center gap-1.5 px-3 h-8 bg-accent-blue text-white text-dense-body font-bold uppercase tracking-widest hover:opacity-90 transition-opacity">
            <Plus size={14} />
            <span>Nova</span>
          </button>
        </div>
      </header>

      {/* View Content */}
      <main className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          {viewMode === 'agenda' && (
            <motion.div
              key="agenda"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full overflow-y-auto p-4 scrollbar-hide"
            >
              <div className="bg-bg-surface border border-border-main">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border-main bg-bg-primary/30">
                      <th className="px-4 py-2 text-dense-label text-text-muted w-10">#</th>
                      <th className="px-4 py-2 text-dense-label text-text-muted">Tarefa</th>
                      <th className="px-4 py-2 text-dense-label text-text-muted">Cliente</th>
                      <th className="px-4 py-2 text-dense-label text-text-muted">Prazo</th>
                      <th className="px-4 py-2 text-dense-label text-text-muted">Status</th>
                      <th className="px-4 py-2 text-dense-label text-text-muted text-right pr-4">Responsável</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-main/50">
                    {tasksData.map((task) => (
                      <tr 
                        key={task.id} 
                        onClick={() => setSelectedTask(task)}
                        className="hover:bg-bg-elevated/50 transition-colors cursor-pointer group"
                      >
                        <td className="px-4 py-3">
                           <div className={cn(
                             "w-1 h-3 transition-all group-hover:h-5",
                             task.priority === 'critical' ? "bg-accent-red" : task.priority === 'medium' ? "bg-accent-yellow" : "bg-accent-green"
                           )} />
                        </td>
                        <td className="px-4 py-3 text-dense-body font-medium text-text-primary group-hover:text-accent-blue">
                          {task.title}
                        </td>
                        <td className="px-4 py-3 text-dense-body text-text-secondary">
                          {task.client}
                        </td>
                        <td className="px-4 py-3 text-dense-body text-text-muted italic">
                          {task.due}
                        </td>
                        <td className="px-4 py-3">
                           <span className={cn(
                             "text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 border !rounded-[2px]",
                             task.status === 'in_progress' ? "bg-accent-blue/10 text-accent-blue border-accent-blue/20" : "bg-bg-elevated text-text-muted border-border-main"
                           )}>
                             {task.status === 'in_progress' ? 'Andamento' : 'Aguardando'}
                           </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                           <div className="flex justify-end">
                              <div className="w-5 h-5 bg-accent-purple rounded-full flex items-center justify-center text-[8px] font-bold text-white uppercase">AS</div>
                           </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {viewMode === 'kanban' && (
            <motion.div
              key="kanban"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full overflow-x-auto p-4 flex gap-4 scrollbar-hide"
            >
              {[
                { label: 'A Fazer', id: 'pending' },
                { label: 'Em Andamento', id: 'in_progress' },
                { label: 'Concluído', id: 'completed' },
              ].map(column => (
                <div key={column.id} className="w-80 shrink-0 flex flex-col gap-3">
                   <div className="flex items-center justify-between px-1 h-8">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-widest text-text-primary">{column.label}</span>
                        <span className="text-[10px] font-bold text-text-muted bg-bg-surface px-1.5 border border-border-main !rounded-[2px] tabular-nums">
                          {tasksData.filter(t => t.status === column.id || (column.id === 'pending' && t.status !== 'in_progress' && t.status !== 'completed')).length}
                        </span>
                      </div>
                      <Plus size={14} className="text-text-muted hover:text-text-primary cursor-pointer" />
                   </div>
                   
                   <div className="flex-1 space-y-3">
                      {tasksData.filter(t => t.status === column.id || (column.id === 'pending' && t.status !== 'in_progress' && t.status !== 'completed')).map(task => (
                        <div 
                          key={task.id}
                          onClick={() => setSelectedTask(task)}
                          className="bg-bg-surface border border-border-main p-3 space-y-3 cursor-pointer hover:border-accent-blue transition-colors group"
                        >
                           <div className="flex justify-between items-start">
                              <span className="text-[9px] font-black uppercase text-accent-purple bg-accent-purple/10 px-1 border border-accent-purple/20">
                                 {task.type}
                              </span>
                              <span className={cn(
                                "w-1.5 h-1.5 !rounded-full",
                                task.priority === 'critical' ? "bg-accent-red shadow-[0_0_4px_#DA3633]" : task.priority === 'medium' ? "bg-accent-yellow" : "bg-accent-green"
                              )} />
                           </div>
                           <h4 className="text-dense-body font-semibold text-text-primary leading-tight group-hover:text-accent-blue transition-colors">{task.title}</h4>
                           <div className="flex items-center justify-between text-[11px] text-text-muted">
                              <span>{task.client.split(' ')[0]}...</span>
                              <div className="flex items-center gap-1">
                                 <Clock size={10} />
                                 <span>{task.due.split('/')[0]}/{task.due.split('/')[1]}</span>
                              </div>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Same Global Detail Panel */}
      <TaskDetailPanel 
        task={selectedTask} 
        onClose={() => setSelectedTask(null)} 
      />
    </div>
  );
}
