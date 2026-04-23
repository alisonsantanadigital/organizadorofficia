'use client';

import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  Filter, 
  ChevronDown, 
  Bell, 
  MoreHorizontal, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Activity,
  ArrowUpRight,
  Target
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { TaskDetailPanel } from '@/components/task-detail-panel';

const tasksData = [
  { id: '1', title: 'Conferência de Notas de Entrada', client: 'Padaria Silva LTDA', due: '20/04/2026', priority: 'critical', status: 'pending', type: 'Fiscal' },
  { id: '2', title: 'Cálculo de Provento de Férias', client: 'Tech Solutions SA', due: '21/04/2026', priority: 'medium', status: 'pending', type: 'RH' },
  { id: '3', title: 'Geração de Guia DAS', client: 'Mercado Preço Bom', due: '22/04/2026', priority: 'low', status: 'completed', type: 'Federal' },
  { id: '4', title: 'Revisão de SPED Contribuições', client: 'Indústria Metalúrgica', due: '19/04/2026', priority: 'critical', status: 'pending', type: 'Fiscal' },
  { id: '5', title: 'Fechamento de Folha de Pagamento', client: 'Clínica Sorriso', due: '05/05/2026', priority: 'medium', status: 'pending', type: 'RH' },
];

export default function DashboardPage() {
  const [selectedTask, setSelectedTask] = useState<any>(null);

  return (
    <div className="flex flex-col h-full grow">
      {/* Top Header Bar */}
      <header className="h-12 border-b border-border-main flex items-center justify-between px-4 bg-bg-primary shrink-0 relative z-20">
        <div className="flex items-center gap-4">
          <h1 className="text-dense-title text-text-primary">Visão Geral</h1>
          <div className="w-[1px] h-4 bg-border-main" />
          <div className="flex items-center gap-1.5 text-text-muted">
            <span className="text-[11px] font-bold uppercase tracking-widest">Office:</span>
            <span className="text-dense-body text-text-primary px-1.5 py-0.5 bg-bg-elevated border border-border-main font-medium">Matriz SP</span>
          </div>
        </div>

        <div className="flex-1 flex justify-center px-8">
          <div className="relative w-full max-w-[400px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={14} />
            <input 
              type="text" 
              placeholder="Buscar tarefa, cliente..."
              className="w-full h-8 pl-9 pr-4 bg-bg-surface border border-border-main text-dense-body text-text-primary placeholder:text-text-muted focus:border-accent-blue transition-colors"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 h-8 text-dense-body text-text-secondary border border-border-main hover:bg-bg-elevated transition-colors">
            <Filter size={14} />
            <span>Filtros</span>
            <ChevronDown size={14} />
          </button>
          
          <button className="flex items-center gap-1.5 px-3 h-8 bg-accent-blue text-white text-dense-body font-bold uppercase tracking-widest hover:opacity-90 transition-opacity">
            <Plus size={14} />
            <span>Nova Tarefa</span>
          </button>

          <div className="w-[1px] h-4 bg-border-main mx-1" />

          <button className="relative p-1.5 text-text-muted hover:text-text-primary transition-colors">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-red border-2 border-bg-primary rounded-full" />
          </button>

          <div className="w-7 h-7 bg-accent-blue rounded-full flex items-center justify-center text-[10px] font-bold text-white uppercase ml-2 border border-border-main shadow-sm">
            AS
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        {/* Quick Metrics HUD */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Eficiência Operacional', value: '94.2%', icon: Activity, trend: '+2.1%', color: 'text-accent-green' },
            { label: 'Obrigações Vencendo', value: '18', icon: Clock, trend: 'Crítico', color: 'text-accent-red' },
            { label: 'Documentos Pendentes', value: '42', icon: Target, trend: 'Atenção', color: 'text-accent-yellow' },
            { label: 'Concluídas p/ Analista', value: '128', icon: CheckCircle2, trend: 'Meta: 150', color: 'text-accent-blue' },
          ].map((m) => (
            <div key={m.label} className="bg-bg-surface border border-border-main p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-dense-label text-text-muted">{m.label}</span>
                <m.icon size={14} className="text-text-muted" />
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-[24px] font-bold text-text-primary leading-none tracking-tight">{m.value}</span>
                <span className={cn("text-[10px] font-bold uppercase tracking-widest", m.color)}>{m.trend}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Cockpit Tasks Table */}
        <div className="bg-bg-surface border border-border-main overflow-hidden flex flex-col">
          <div className="h-10 flex items-center px-4 bg-bg-elevated border-b border-border-main justify-between">
            <h3 className="text-dense-label text-text-primary">Tarefas Críticas (Atrasadas ou Próximas)</h3>
            <button className="text-[11px] font-bold text-accent-blue hover:underline uppercase tracking-widest">
              Ver Todas
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border-main bg-bg-primary/30">
                  <th className="px-4 py-2 text-dense-label text-text-muted">Status</th>
                  <th className="px-4 py-2 text-dense-label text-text-muted">Tarefa</th>
                  <th className="px-4 py-2 text-dense-label text-text-muted">Cliente</th>
                  <th className="px-4 py-2 text-dense-label text-text-muted">Prazo</th>
                  <th className="px-4 py-2 text-dense-label text-text-muted">Prioridade</th>
                  <th className="px-4 py-2 text-dense-label text-text-muted">Tipo</th>
                  <th className="px-4 py-2 text-dense-label text-text-muted text-right"></th>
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
                        "w-4 h-4 border flex items-center justify-center transition-colors !rounded-none",
                        task.status === 'completed' ? "bg-accent-green border-accent-green" : "border-text-muted group-hover:border-accent-blue"
                      )}>
                        {task.status === 'completed' && <CheckCircle2 size={12} className="text-white" />}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn(
                        "text-dense-body font-medium transition-colors",
                        task.status === 'completed' ? "text-text-muted line-through" : "text-text-primary group-hover:text-accent-blue"
                      )}>
                        {task.title}
                      </span>
                    </td>
                    <td className="px-4 py-3 tabular-nums">
                      <span className="text-dense-body text-text-secondary">{task.client}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn(
                        "text-dense-body font-medium",
                        new Date(task.due.split('/').reverse().join('-')) < new Date() && task.status !== 'completed' ? "text-accent-red" : "text-text-secondary"
                      )}>
                        {task.due}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex">
                        <span className={cn(
                          "text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 !rounded-[2px]",
                          task.priority === 'critical' ? "bg-accent-red/10 text-accent-red border border-accent-red/20" :
                          task.priority === 'medium' ? "bg-accent-yellow/10 text-accent-yellow border border-accent-yellow/20" :
                          "bg-accent-green/10 text-accent-green border border-accent-green/20"
                        )}>
                          {task.priority === 'critical' ? 'Crítico' : task.priority === 'medium' ? 'Médio' : 'Baixo'}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-[11px] font-bold text-accent-purple uppercase tracking-tighter opacity-80">{task.type}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button className="p-1 hover:bg-bg-elevated text-text-muted hover:text-text-primary opacity-0 group-hover:opacity-100 transition-all">
                        <MoreHorizontal size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom Split: Alerts & Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
           <div className="bg-bg-surface border border-border-main overflow-hidden">
              <div className="h-10 flex items-center px-4 bg-bg-elevated border-b border-border-main">
                <h3 className="text-dense-label text-text-primary">Alertas do Sistema</h3>
              </div>
              <div className="p-4 space-y-3">
                 {[
                   { msg: 'Cliente Tech Solutions não enviou extratos bancários.', type: 'error' },
                   { msg: 'Vencimento de DAS em 48h para 12 clientes.', type: 'warning' },
                   { msg: 'Fechamento de folha antecipado devido a feriado.', type: 'info' },
                 ].map((a, i) => (
                   <div key={i} className="flex gap-3 items-start">
                      <AlertCircle size={14} className={cn(
                        "mt-0.5 shrink-0",
                        a.type === 'error' ? "text-accent-red" : a.type === 'warning' ? "text-accent-yellow" : "text-accent-blue"
                      )} />
                      <p className="text-dense-body text-text-secondary leading-tight">{a.msg}</p>
                   </div>
                 ))}
              </div>
           </div>

           <div className="bg-bg-surface border border-border-main overflow-hidden flex flex-col">
              <div className="h-10 flex items-center px-4 bg-bg-elevated border-b border-border-main">
                <h3 className="text-dense-label text-text-primary">Obrigações / Esfera</h3>
              </div>
              <div className="flex-1 flex items-center justify-around p-4 gap-4">
                 {[
                   { label: 'Federal', value: '45', color: 'bg-accent-red' },
                   { label: 'Estadual', value: '28', color: 'bg-accent-blue' },
                   { label: 'Municipal', value: '12', color: 'bg-accent-yellow' },
                 ].map(item => (
                   <div key={item.label} className="flex flex-col items-center gap-1 w-full max-w-[80px]">
                      <div className="text-[20px] font-bold text-text-primary tracking-tight">{item.value}</div>
                      <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest">{item.label}</div>
                      <div className="w-full h-1 bg-border-main mt-2 overflow-hidden !rounded-none">
                         <div className={cn("h-full", item.color)} style={{ width: '60%' }} />
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </main>

      {/* Sliding Detail Panel */}
      <TaskDetailPanel 
        task={selectedTask} 
        onClose={() => setSelectedTask(null)} 
      />
    </div>
  );
}
