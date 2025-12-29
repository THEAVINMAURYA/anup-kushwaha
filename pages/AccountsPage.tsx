
import React, { useState, useMemo } from 'react';
import { AppData, Account, AccountType, TransactionType } from '../types';
import Modal from '../components/Modal';

interface AccountsPageProps {
  data: AppData;
  onSave: (newData: AppData) => void;
  showToast: (msg: string) => void;
}

const AccountsPage: React.FC<AccountsPageProps> = ({ data, onSave, showToast }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState<Partial<Account> | null>(null);
  const [viewingLedger, setViewingLedger] = useState<string | null>(null);

  const openAdd = () => {
    setEditingAccount({
      id: Date.now().toString(),
      name: '',
      bankName: '',
      accountNumber: '',
      balance: 0,
      openingBalance: 0,
      type: AccountType.BANK
    });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!editingAccount?.name) return;
    const newList = [...data.accounts];
    const index = newList.findIndex(a => a.id === editingAccount.id);
    if (index >= 0) newList[index] = editingAccount as Account;
    else newList.push({ ...editingAccount as Account, balance: editingAccount.openingBalance || 0 });

    onSave({ ...data, accounts: newList });
    setIsModalOpen(false);
    showToast('Account Synced');
  };

  const deleteAccount = (id: string) => {
    if (id === 'cash-default') return showToast('Cannot delete default cash');
    if (confirm('Delete this account?')) {
      onSave({ ...data, accounts: data.accounts.filter(a => a.id !== id) });
      showToast('Account Removed');
    }
  };

  return (
    <div className="space-y-8 animate-in">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Liquidity Command</h1>
          <p className="text-slate-500 font-medium text-lg mt-1">Manage multiple bank and cash reserves.</p>
        </div>
        <button onClick={openAdd} className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-xl shadow-indigo-100 flex items-center gap-3">
          <i className="fas fa-plus"></i> Add Account
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.accounts.map((acc) => (
          <div key={acc.id} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-xl transition-all">
            <div className="flex justify-between items-start mb-6">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl ${acc.type === AccountType.BANK ? 'bg-indigo-50 text-indigo-600' : acc.type === AccountType.CASH ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                <i className={`fas ${acc.type === AccountType.BANK ? 'fa-university' : acc.type === AccountType.CASH ? 'fa-wallet' : 'fa-hand-holding-usd'}`}></i>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setEditingAccount(acc); setIsModalOpen(true); }} className="p-2 text-slate-300 hover:text-indigo-600"><i className="fas fa-edit"></i></button>
                <button onClick={() => deleteAccount(acc.id)} className="p-2 text-slate-300 hover:text-rose-500"><i className="fas fa-trash"></i></button>
              </div>
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-1">{acc.name}</h3>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">{acc.bankName || 'Reserves'}</p>
            <div className="pt-4 border-t border-slate-50">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Current Balance</p>
              <p className="text-3xl font-black text-slate-900">₹{acc.balance.toLocaleString('en-IN')}</p>
            </div>
          </div>
        ))}
      </div>

      <Modal title="Configure Account" isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <div className="space-y-6">
           <div className="grid grid-cols-2 gap-4">
              <input placeholder="Name" value={editingAccount?.name} onChange={e => setEditingAccount({...editingAccount!, name: e.target.value})} className="w-full px-5 py-4 bg-slate-50 rounded-2xl border-0 font-bold" />
              <input placeholder="Bank" value={editingAccount?.bankName} onChange={e => setEditingAccount({...editingAccount!, bankName: e.target.value})} className="w-full px-5 py-4 bg-slate-50 rounded-2xl border-0 font-bold" />
           </div>
           <div className="grid grid-cols-2 gap-4">
              <select value={editingAccount?.type} onChange={e => setEditingAccount({...editingAccount!, type: e.target.value as AccountType})} className="w-full px-5 py-4 bg-slate-50 rounded-2xl border-0 font-bold">
                <option value={AccountType.BANK}>Bank</option>
                <option value={AccountType.CASH}>Cash</option>
                <option value={AccountType.LOAN}>Loan</option>
              </select>
              <input type="number" placeholder="Opening Bal" value={editingAccount?.openingBalance} onChange={e => setEditingAccount({...editingAccount!, openingBalance: parseFloat(e.target.value) || 0})} className="w-full px-5 py-4 bg-slate-50 rounded-2xl border-0 font-bold" />
           </div>
           <button onClick={handleSave} className="w-full py-5 bg-indigo-600 text-white font-black rounded-3xl shadow-xl mt-4">Save Account</button>
        </div>
      </Modal>
    </div>
  );
};

export default AccountsPage;
