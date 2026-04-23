'use client';

import React from 'react';
import { X, Clock, Calendar, User, Tag, Paperclip, MoreHorizontal, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

interface Task {
  id: string;
  title: string;
  client: string;
  due: string;
  priority: 'low' | 'medium' | 'critical';
  status: string;
  type: string;
}

interface TaskDetailPanelProps {
  task: Task | null;
  onClose: () => void;
}

export function TaskDetailPanel({ task, onClose }: TaskDetailPanelProps) {
  return (
    <AnimatePresence>
      {task && (
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed right-0 top-0 w-[400px] h-screen bg-bg-surface border-l border-border-main z-50 shadow-2xl flex flex-col"
        >
          {/* Header */}
          <div className="h-12 flex items-center justify-between px-4 border-b border-border-main">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-text-muted" />
              <span className="text-dense-label text-text-muted">Detalhes da Tarefa</span>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-1.5 hover:bg-bg-elevated text-text-muted hover:text-text-primary transition-colors">
                <MoreHorizontal size={16} />
              </button>
              <button 
                onClick={onClose}
                className="p-1.5 hover:bg-bg-elevated text-text-muted hover:text-text-primary transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className={cn(
                  "px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest !rounded-[2px]",
                  task.priority === 'critical' ? "bg-accent-red/10 text-accent-red border border-accent-red/20" :
                  task.priority === 'medium' ? "bg-accent-yellow/10 text-accent-yellow border border-accent-yellow/20" :
                  "bg-accent-green/10 text-accent-green border border-accent-green/20"
                )}>
                  {task.priority === 'critical' ? 'Crítico' : task.priority === 'medium' ? 'Médio' : 'Baixo'}
                </span>
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest bg-accent-purple/10 text-accent-purple border border-accent-purple/20 !rounded-[2px]">
                  {task.type}
                </span>
              </div>
              <h2 className="text-dense-header text-text-primary leading-tight font-semibold">
                {task.title}
              </h2>
            </div>

            <div className="space-y-4 pt-4 border-t border-border-main">
              <div className="flex items-center text-dense-body">
                <div className="w-24 text-text-muted flex items-center gap-2">
                  <User size={14} /> Proprietário
                </div>
                <div className="flex items-center gap-2 text-text-primary">
                  <div className="w-5 h-5 bg-accent-blue rounded-full flex items-center justify-center text-[9px] font-bold">AS</div>
                  Alison Santana
                </div>
              </div>

              <div className="flex items-center text-dense-body">
                <div className="w-24 text-text-muted flex items-center gap-2">
                  <Calendar size={14} /> Prazo
                </div>
                <div className="text-text-primary">{task.due}</div>
              </div>

              <div className="flex items-center text-dense-body">
                <div className="w-24 text-text-muted flex items-center gap-2">
                  <Tag size={14} /> Cliente
                </div>
                <div className="text-accent-blue hover:underline cursor-pointer font-medium">{task.client}</div>
              </div>

              <div className="flex items-center text-dense-body">
                <div className="w-24 text-text-muted flex items-center gap-2">
                  <Clock size={14} /> Status
                </div>
                <div className="px-2 py-0.5 bg-bg-elevated border border-border-main text-[11px] text-text-secondary font-medium">
                  {task.status === 'pending' ? 'Em Aberto' : 'Concluído'}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-dense-title text-text-primary">Descrição</h3>
              <p className="text-dense-body text-text-secondary leading-relaxed">
                Análise e conferência dos documentos fiscais enviados pelo cliente referentes ao mês anterior. 
                Geração da guia DAS e envio para aprovação.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-border-main">
              <div className="flex items-center justify-between">
                <h3 className="text-dense-title text-text-primary">Anexos</h3>
                <button className="flex items-center gap-1 text-[11px] font-bold text-accent-blue uppercase tracking-widest">
                  <PlusIcon size={12} /> Adicionar
                </button>
              </div>
              <div className="p-3 bg-bg-elevated border border-border-main border-dashed flex flex-col items-center justify-center gap-2 h-24">
                <Paperclip size={20} className="text-text-muted" />
                <span className="text-[11px] text-text-muted font-bold uppercase tracking-widest">Arraste arquivos aqui</span>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-border-main">
             <button className="w-full h-9 bg-accent-blue text-white text-dense-body font-bold uppercase tracking-widest hover:bg-opacity-90 transition-colors">
                Finalizar Tarefa
             </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { Plus as PlusIcon } from 'lucide-react';
