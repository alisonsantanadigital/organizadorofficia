'use client';

import React, { useState, useEffect } from 'react';
import { collection, query, getDocs, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { motion } from 'motion/react';
import { 
  FileText, 
  BarChart3, 
  TrendingUp, 
  Users, 
  AlertTriangle,
  Download,
  Calendar as CalendarIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function RelatoriosPage() {
  const [loading, setLoading] = useState(false);
  
  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Relatórios Mensais</h1>
          <p className="text-slate-500 mt-1">Desempenho operacional e produtividade do escritório.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-all text-sm font-medium shadow-sm">
          <Download size={16} />
          Exportar PDF
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Monthly Summary */}
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                    <TrendingUp size={20} />
                  </div>
                  <h3 className="font-bold text-slate-900">Produtividade</h3>
                </div>
                <div className="flex items-end gap-4">
                  <span className="text-4xl font-black text-slate-900">92%</span>
                  <span className="text-sm font-bold text-green-600 mb-1">+5% vs mês anterior</span>
                </div>
                <p className="text-xs text-slate-500 mt-4 font-medium italic">Baseado em 158 tarefas concluídas no prazo.</p>
             </div>

             <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-red-100 text-red-600 rounded-lg">
                    <AlertTriangle size={20} />
                  </div>
                  <h3 className="font-bold text-slate-900">Pendências Críticas</h3>
                </div>
                <div className="flex items-end gap-4">
                  <span className="text-4xl font-black text-slate-900">12</span>
                  <span className="text-sm font-bold text-red-600 mb-1">Cuidado!</span>
                </div>
                <p className="text-xs text-slate-500 mt-4 font-medium italic">Tarefas com vencimento nos próximos 3 dias.</p>
             </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
            <div className="flex items-center justify-between mb-8">
               <h3 className="text-lg font-bold text-slate-900">Volume de Trabalho por Categoria</h3>
               <BarChart3 size={20} className="text-slate-300" />
            </div>
            <div className="space-y-6">
               {[
                 { label: 'Fiscal / Impostos', value: 85, color: 'bg-blue-500' },
                 { label: 'Folha de Pagamento', value: 62, color: 'bg-purple-500' },
                 { label: 'Contábil / Balancetes', value: 34, color: 'bg-orange-500' },
                 { label: 'Legalização / Abertura', value: 12, color: 'bg-cyan-500' },
               ].map((item) => (
                 <div key={item.label} className="space-y-2">
                    <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                      <span className="text-slate-500">{item.label}</span>
                      <span className="text-slate-900">{item.value} tarefas</span>
                    </div>
                    <div className="bg-slate-50 rounded-full h-2 w-full">
                       <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(item.value / 85) * 100}%` }}
                        className={cn("h-2 rounded-full", item.color)} 
                       />
                    </div>
                 </div>
               ))}
            </div>
          </div>
        </div>

        {/* Client Leaderboard (Most Demanding) */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl flex flex-col h-full">
           <div className="flex items-center gap-3 mb-8">
             <CalendarIcon size={20} className="text-blue-400" />
             <h3 className="font-bold text-lg">Ranking de Demanda</h3>
           </div>
           
           <div className="space-y-6 flex-1">
             {[
               { name: 'Tech Solutions SA', status: 'high', score: 145 },
               { name: 'Padaria Silva LTDA', status: 'medium', score: 92 },
               { name: 'Mercado Preço Bom', status: 'medium', score: 78 },
               { name: 'Oficina do João MEI', status: 'low', score: 12 },
             ].map((client, i) => (
               <div key={client.name} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <span className="text-slate-500 font-mono text-xs">{ (i + 1).toString().padStart(2, '0') }</span>
                    <div>
                      <h4 className="font-bold text-sm group-hover:text-blue-400 transition-colors">{client.name}</h4>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest leading-none mt-1">Pontuação: {client.score}</p>
                    </div>
                  </div>
                  <div className={cn(
                    "w-1.5 h-1.5 rounded-full",
                    client.status === 'high' ? "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]" :
                    client.status === 'medium' ? "bg-blue-500" : "bg-slate-700"
                  )} />
               </div>
             ))}
           </div>

           <div className="mt-8 pt-8 border-t border-slate-800">
             <p className="text-xs text-slate-500 font-medium italic">
               O Ranking é calculado com base no volume de tarefas e tempo de resposta dos documentos.
             </p>
           </div>
        </div>
      </div>
    </div>
  );
}
