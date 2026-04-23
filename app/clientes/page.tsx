'use client';

import React, { useState, useEffect } from 'react';
import { 
  collection, 
  query, 
  getDocs, 
  orderBy,
} from 'firebase/firestore';
import { db, handleFirestoreError } from '@/lib/firebase';
import { 
  Search, 
  Plus, 
  Filter, 
  ChevronDown, 
  MoreHorizontal, 
  Building2, 
  Mail, 
  Phone,
  ShieldCheck,
  MoreVertical,
  Loader2,
  Users
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

interface Client {
  id: string;
  name: string;
  registration_number: string;
  type: string;
  status: 'ok' | 'warning' | 'delayed';
  tax_regime: string;
  responsible_analyst?: string;
  email?: string;
  phone?: string;
}

export default function ClientesPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  async function fetchClients() {
    try {
      setLoading(true);
      const q = query(collection(db, 'clients'), orderBy('name', 'asc'));
      const querySnapshot = await getDocs(q);
      const loaded: Client[] = [];
      querySnapshot.forEach((doc) => {
        loaded.push({ id: doc.id, ...doc.data() } as Client);
      });
      setClients(loaded);
    } catch (error) {
      handleFirestoreError(error, 'list', 'clients');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchClients();
  }, []);

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.registration_number.includes(searchTerm)
  );

  return (
    <div className="flex flex-col h-full grow">
      {/* Header */}
      <header className="h-12 border-b border-border-main flex items-center justify-between px-4 bg-bg-primary shrink-0 relative z-20">
        <div className="flex items-center gap-4">
          <h1 className="text-dense-title text-text-primary uppercase tracking-tight">Gestão de Clientes</h1>
        </div>

        <div className="flex-1 flex justify-center px-8">
           <div className="relative w-full max-w-[400px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={14} />
              <input 
                type="text" 
                placeholder="Buscar por nome ou CNPJ..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-8 pl-9 pr-4 bg-bg-surface border border-border-main text-dense-body text-text-primary placeholder:text-text-muted focus:border-accent-blue transition-colors"
              />
           </div>
        </div>

        <div className="flex items-center gap-2">
           <button className="flex items-center gap-1.5 px-3 h-8 bg-accent-blue text-white text-dense-body font-bold uppercase tracking-widest hover:opacity-90 transition-opacity">
              <Plus size={14} />
              <span>Novo Cliente</span>
           </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 scrollbar-hide">
         {loading ? (
            <div className="h-full flex flex-col items-center justify-center text-text-muted gap-4">
               <Loader2 className="animate-spin text-accent-blue" size={32} />
               <p className="text-dense-label uppercase tracking-widest">Sincronizando Base de Clientes...</p>
            </div>
         ) : filteredClients.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-text-muted opacity-40">
               <Users size={64} className="mb-4" />
               <h3 className="text-dense-title text-text-primary">Nenhum cliente registrado</h3>
               <p className="text-dense-body mt-2">Clique em "Novo Cliente" para iniciar.</p>
            </div>
         ) : (
            <div className="bg-bg-surface border border-border-main overflow-hidden">
               <table className="w-full text-left border-collapse">
                  <thead>
                     <tr className="border-b border-border-main bg-bg-primary/30">
                        <th className="px-4 py-2 text-dense-label text-text-muted">Status</th>
                        <th className="px-4 py-2 text-dense-label text-text-muted">Nome do Cliente / Razão Social</th>
                        <th className="px-4 py-2 text-dense-label text-text-muted">CNPJ / CPF</th>
                        <th className="px-4 py-2 text-dense-label text-text-muted">Regime Tributário</th>
                        <th className="px-4 py-2 text-dense-label text-text-muted">Contato</th>
                        <th className="px-4 py-2 text-dense-label text-text-muted">Analista</th>
                        <th className="px-4 py-2 text-dense-label text-text-muted text-right"></th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-border-main/50">
                     {filteredClients.map((client) => (
                        <tr 
                           key={client.id}
                           className="hover:bg-bg-elevated/50 transition-colors cursor-pointer group"
                        >
                           <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                 <div className={cn(
                                    "w-1.5 h-1.5 !rounded-full shrink-0",
                                    client.status === 'ok' ? "bg-accent-green" : client.status === 'warning' ? "bg-accent-yellow" : "bg-accent-red"
                                 )} />
                                 <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted group-hover:text-text-primary">
                                    {client.status === 'ok' ? 'Regular' : client.status === 'warning' ? 'Atenção' : 'Atrasado'}
                                 </span>
                              </div>
                           </td>
                           <td className="px-4 py-3">
                              <div className="flex flex-col">
                                 <span className="text-dense-body font-semibold text-text-primary group-hover:text-accent-blue transition-colors uppercase tracking-tight">{client.name}</span>
                                 <span className="text-[10px] text-text-muted font-bold tracking-widest">{client.id.slice(0, 8)}</span>
                              </div>
                           </td>
                           <td className="px-4 py-3 tabular-nums text-dense-body text-text-secondary">
                              {client.registration_number}
                           </td>
                           <td className="px-4 py-3">
                              <span className="text-[11px] font-bold text-accent-purple bg-accent-purple/10 px-1.5 py-0.5 border border-accent-purple/20 uppercase tracking-tighter">
                                 {client.tax_regime}
                              </span>
                           </td>
                           <td className="px-4 py-3">
                              <div className="flex flex-col gap-0.5">
                                 <div className="flex items-center gap-1.5 text-text-muted group-hover:text-text-secondary">
                                    <Mail size={10} />
                                    <span className="text-[11px] truncate max-w-[150px]">{client.email || 'N/A'}</span>
                                 </div>
                                 <div className="flex items-center gap-1.5 text-text-muted group-hover:text-text-secondary">
                                    <Phone size={10} />
                                    <span className="text-[11px]">{client.phone || 'N/A'}</span>
                                 </div>
                              </div>
                           </td>
                           <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                 <div className="w-5 h-5 bg-bg-elevated border border-border-main rounded-full flex items-center justify-center text-[8px] font-bold text-text-secondary">
                                    {client.responsible_analyst?.slice(0, 2) || 'AS'}
                                 </div>
                                 <span className="text-[11px] text-text-muted">{client.responsible_analyst || 'Admin'}</span>
                              </div>
                           </td>
                           <td className="px-4 py-3 text-right">
                              <button className="p-1.5 hover:bg-bg-elevated text-text-muted hover:text-text-primary opacity-0 group-hover:opacity-100 transition-all">
                                 <MoreVertical size={14} />
                              </button>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         )}
      </main>
    </div>
  );
}
