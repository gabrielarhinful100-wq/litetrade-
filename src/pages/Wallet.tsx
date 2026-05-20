import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, ArrowDownCircle, ArrowUpCircle, History, Wallet as WalletIcon, ExternalLink, ShieldCheck } from 'lucide-react';
import { useSound } from '../context/SoundContext';

const Wallet: React.FC = () => {
  const { playSfx } = useSound();

  const balances = [
    { currency: 'US Dollar', code: 'USD', balance: '$25,400.00', icon: '🇺🇸' },
    { currency: 'Euro', code: 'EUR', balance: '€12,200.50', icon: '🇪🇺' },
    { currency: 'Bitcoin', code: 'BTC', balance: '0.4521 BTC', icon: '₿' },
    { currency: 'Ethereum', code: 'ETH', balance: '5.20 ETH', icon: 'Ξ' },
  ];

  const transactions = [
    { type: 'Deposit', amount: '+$5,000.00', date: '2023-10-24 14:20', status: 'Completed', method: 'Visa •••• 4242' },
    { type: 'Withdrawal', amount: '-$1,200.00', date: '2023-10-22 09:15', status: 'Pending', method: 'Crypto Wallet' },
    { type: 'Deposit', amount: '+$2,500.00', date: '2023-10-18 18:45', status: 'Completed', method: 'Bank Transfer' },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 lg:p-8 space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold">My Portfolio</h1>
          <p className="text-slate-400">Manage your funds and transaction history</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => playSfx('click')}
            className="flex-1 md:flex-none px-6 py-3 bg-gold text-slate-950 font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-gold/20"
          >
            <ArrowDownCircle size={20} /> Deposit
          </button>
          <button
             onClick={() => playSfx('click')}
             className="flex-1 md:flex-none px-6 py-3 bg-slate-900 border border-slate-800 text-white font-bold rounded-2xl flex items-center justify-center gap-2"
          >
            <ArrowUpCircle size={20} /> Withdraw
          </button>
        </div>
      </header>

      {/* Balance Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {balances.map((b, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.02 }}
            className="p-6 rounded-3xl bg-slate-900 border border-slate-800 relative overflow-hidden group"
          >
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/5 rounded-full rotate-12 transition-transform group-hover:scale-110" />
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">{b.icon}</span>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{b.code}</span>
            </div>
            <div className="text-slate-400 text-xs font-medium mb-1">{b.currency}</div>
            <div className="text-2xl font-bold">{b.balance}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Transactions */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
            <div className="p-6 border-b border-slate-800 flex items-center justify-between">
              <h3 className="font-bold flex items-center gap-2">
                <History size={20} className="text-gold" />
                Transaction History
              </h3>
              <button className="text-xs text-slate-500 hover:text-white flex items-center gap-1">
                View All <ExternalLink size={12} />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <tbody className="divide-y divide-slate-800">
                  {transactions.map((tx, i) => (
                    <tr key={i} className="hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-xl ${tx.type === 'Deposit' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                            {tx.type === 'Deposit' ? <ArrowDownCircle size={18} /> : <ArrowUpCircle size={18} />}
                          </div>
                          <div>
                            <div className="font-bold text-sm">{tx.type}</div>
                            <div className="text-xs text-slate-500">{tx.method}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-500">{tx.date}</td>
                      <td className={`px-6 py-4 font-mono font-bold ${tx.amount.startsWith('+') ? 'text-emerald-500' : 'text-red-500'}`}>
                        {tx.amount}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${tx.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-yellow-500/20 text-yellow-500'}`}>
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Security / KYC Sidebar */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-blue-600 shadow-xl shadow-blue-600/20 text-white relative overflow-hidden">
             <div className="absolute bottom-0 right-0 opacity-10">
               <ShieldCheck size={120} />
             </div>
             <h3 className="text-xl font-bold mb-2">KYC Verification</h3>
             <p className="text-blue-100 text-sm mb-6">Verify your identity to increase withdrawal limits and unlock premium features.</p>
             <button className="w-full py-3 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-colors">
               Start Verification
             </button>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800">
            <h4 className="font-bold mb-4">Security Checklist</h4>
            <div className="space-y-4">
              {[
                { label: 'Email Verified', done: true },
                { label: 'Two-Factor Auth (2FA)', done: false },
                { label: 'Identity Documents', done: false },
                { label: 'Anti-Phishing Code', done: true },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${item.done ? 'bg-emerald-500' : 'border-2 border-slate-800'}`}>
                    {item.done && <ShieldCheck size={12} className="text-slate-950" />}
                  </div>
                  <span className={`text-sm ${item.done ? 'text-slate-300' : 'text-slate-500'}`}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;