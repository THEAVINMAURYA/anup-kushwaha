
import React, { useState } from 'react';
import { AppData, TransactionType } from '../types';

const CalendarPage: React.FC<{ data: AppData }> = ({ data }) => {
  const [curr, setCurr] = useState(new Date());
  const daysInMonth = new Date(curr.getFullYear(), curr.getMonth() + 1, 0).getDate();
  const startDay = new Date(curr.getFullYear(), curr.getMonth(), 1).getDay();

  const getDayData = (day: number) => {
    const dStr = `${curr.getFullYear()}-${String(curr.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const items = data.transactions.filter(t => t.date === dStr);
    const inc = items.filter(i => i.type === TransactionType.INCOME).reduce((s, i) => s + i.amount, 0);
    const exp = items.filter(i => i.type === TransactionType.EXPENSE).reduce((s, i) => s + i.amount, 0);
    return { inc, exp, items };
  };

  return (
    <div className="space-y-8 animate-in">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Accounting Calendar</h1>
          <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">{curr.toLocaleString('default', { month: 'long', year: 'numeric' })}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setCurr(new Date(curr.setMonth(curr.getMonth() - 1)))} className="p-4 bg-white border border-slate-100 rounded-2xl hover:bg-slate-50"><i className="fas fa-chevron-left"></i></button>
          <button onClick={() => setCurr(new Date(curr.setMonth(curr.getMonth() + 1)))} className="p-4 bg-white border border-slate-100 rounded-2xl hover:bg-slate-50"><i className="fas fa-chevron-right"></i></button>
        </div>
      </header>

      <div className="grid grid-cols-7 gap-4">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
          <div key={d} className="text-center text-[10px] font-black text-slate-400 uppercase tracking-widest pb-4">{d}</div>
        ))}
        {Array.from({ length: startDay }).map((_, i) => <div key={`empty-${i}`} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const { inc, exp } = getDayData(day);
          return (
            <div key={day} className="bg-white min-h-[120px] p-4 rounded-3xl border border-slate-100 shadow-sm hover:border-indigo-200 transition-all flex flex-col justify-between">
              <span className="text-sm font-black text-slate-800">{day}</span>
              <div className="space-y-1">
                {inc > 0 && <p className="text-[9px] font-black text-emerald-500">+{inc.toLocaleString()}</p>}
                {exp > 0 && <p className="text-[9px] font-black text-rose-500">-{exp.toLocaleString()}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarPage;
