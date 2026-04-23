'use client';

import React, { useState, useEffect } from 'react';
import { collection, query, getDocs, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { motion } from 'motion/react';
import { 
  Bell, 
  Mail, 
  MessageSquare, 
  Clock,
  CheckCircle,
  MoreVertical,
  Loader2
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function NotificacoesPage() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchNotifications() {
    try {
      const q = query(collection(db, 'notifications'), orderBy('sent_at', 'desc'));
      const snap = await getDocs(q);
      const items: any[] = [];
      snap.forEach(doc => items.push({ id: doc.id, ...doc.data() }));
      setNotifications(items);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchNotifications();
  }, []);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Central de Notificações</h1>
          <p className="text-slate-500 mt-1">Histórico de alertas enviados aos clientes e lembretes automáticos.</p>
        </div>
        <div className="bg-blue-100 text-blue-600 p-3 rounded-full">
           <Bell size={24} />
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 size={40} className="animate-spin text-slate-300" />
        </div>
      ) : notifications.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-slate-100 rounded-3xl p-20 text-center">
            <Mail size={48} className="mx-auto text-slate-200 mb-4" />
            <h3 className="text-lg font-bold text-slate-900">Nenhuma notificação enviada</h3>
            <p className="text-slate-500">O sistema enviará alertas automáticos assim que houver pendências.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notifications.map((notif, i) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              key={notif.id}
              className="bg-white border border-slate-100 rounded-2xl p-5 flex items-start gap-4 shadow-sm hover:border-slate-200 transition-all group"
            >
              <div className={cn(
                "p-3 rounded-xl",
                notif.type === 'whatsapp' ? "bg-green-100 text-green-600" :
                notif.type === 'email' ? "bg-blue-100 text-blue-600" : "bg-yellow-100 text-yellow-600"
              )}>
                {notif.type === 'whatsapp' ? <MessageSquare size={20} /> : 
                 notif.type === 'email' ? <Mail size={20} /> : <Clock size={20} />}
              </div>

              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-slate-900">
                    {notif.type === 'reminder' ? 'Lembrete de Documentos' : 'Notificação de Envio'}
                  </h4>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    {notif.sent_at?.toDate ? new Date(notif.sent_at.toDate()).toLocaleString('pt-BR') : 'Agora'}
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-3">{notif.message}</p>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 px-2 py-0.5 bg-green-50 text-green-600 rounded text-[10px] font-bold uppercase tracking-wider">
                    <CheckCircle size={10} />
                    Entregue
                  </div>
                </div>
              </div>

              <button className="text-slate-300 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreVertical size={18} />
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
