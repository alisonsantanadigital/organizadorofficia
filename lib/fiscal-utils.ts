import { collection, addDoc, getDocs, query, where, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const baseCalendar = [
  { name: 'DAS - Simples Nacional', due_day: 20, regime: 'Simples Nacional', recurrence: 'monthly' },
  { name: 'DCTF Mensal', due_day: 15, regime: 'Lucro Presumido', recurrence: 'monthly' },
  { name: 'DCTF Mensal', due_day: 15, regime: 'Lucro Real', recurrence: 'monthly' },
  { name: 'FGTS / eSocial', due_day: 7, regime: 'Simples Nacional', recurrence: 'monthly' },
  { name: 'FGTS / eSocial', due_day: 7, regime: 'Lucro Presumido', recurrence: 'monthly' },
  { name: 'FGTS / eSocial', due_day: 7, regime: 'Lucro Real', recurrence: 'monthly' },
  { name: 'DAS - MEI', due_day: 20, regime: 'MEI', recurrence: 'monthly' },
  { name: 'DEFIS', due_day: 31, due_month: 3, regime: 'Simples Nacional', recurrence: 'yearly' },
];

export async function seedFiscalCalendar() {
  const q = query(collection(db, 'fiscal_calendar'));
  const snap = await getDocs(q);
  if (snap.empty) {
    for (const item of baseCalendar) {
      await addDoc(collection(db, 'fiscal_calendar'), item);
    }
    console.log('Calendário fiscal semeado com sucesso!');
  }
}

export async function generateClientTasks(clientId: string, regime: string) {
  const q = query(collection(db, 'fiscal_calendar'), where('regime', '==', regime));
  const snap = await getDocs(q);
  
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  for (const docSnap of snap.docs) {
    const config = docSnap.data();
    
    // Generate for next 3 months
    for (let i = 0; i < 3; i++) {
        let month = currentMonth + i;
        let year = currentYear;
        if (month > 11) {
            month -= 12;
            year += 1;
        }

        // For yearly items, only generate if month matches
        if (config.recurrence === 'yearly' && config.due_month !== (month + 1)) {
            continue;
        }

        const dueDate = new Date(year, month, config.due_day);
        
        await addDoc(collection(db, 'tasks'), {
            client_id: clientId,
            title: config.name,
            due_date: dueDate,
            status: 'pending',
            priority: 'medium',
            service_type: 'Fiscal',
            completion_percentage: 0,
            created_at: new Date()
        });
    }
  }
}
