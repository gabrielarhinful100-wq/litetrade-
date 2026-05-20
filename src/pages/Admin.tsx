import React from 'react';
import { Users, DollarSign, ArrowDownLeft, ArrowUpRight, BarChart3, Settings, AlertCircle, CheckCircle2 } from 'lucide-react';

const Admin: React.FC = () => {
  const adminStats = [
    { label: 'Total Users', value: '12,854', icon: <Users className="text-blue-500" />, change: '+124 today' },
    { label: 'Platform Volume', value: '$1.2M', icon: <BarChart3 className="text-gold" />, change: '+$14k since last hour' },
    { label: 'Pending Withdrawals', value: '42', icon: <AlertCircle className="text-red-500" />, change: '$8.4k total value' },
    { label: 'Approved Deposits', value: '1,204', icon: <CheckCircle2 className="text-emerald-500" />, change: '$124k total value' },
  ];

  const recentActivities = [
    { user: 'admin@globalforex.com', action: 'Changed commission rate', time: '2 mins ago' },
    { user: 'user_4821', action: 'KYC Document Submission', time: '15 mins ago' },
    { user: 'system', action: 'Backup completed', time: '1 hour ago' },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 lg:p-8 space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Admin Controller</h1>
          <p className="text-slate-400">Manage platform operations and monitor performance</p>
        </div>
        <button className="p-3 bg-slate-900 border border-slate-800 rounded-2xl text-slate-400 hover:text-white transition-colors">
          <Settings size={20} />
        </button>
      </header>

      {/* Admin Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {adminStats.map((stat, i) => (
          <div key={i} className="p-6 rounded-3xl bg-slate-900 border border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-slate-950 rounded-2xl">{stat.icon}</div>
            </div>
            <div className="text-slate-500 text-xs font-bold uppercase mb-1">{stat.label}</div>
            <div className="text-2xl font-bold mb-2">{stat.value}</div>
            <div className="text-xs text-slate-400 font-medium">{stat.change}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* User Management Mock */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
           <div className="p-6 border-b border-slate-800 flex items-center justify-between">
              <h3 className="font-bold">User Management</h3>
              <div className="flex gap-2">
                 <input type="text" placeholder="Search user ID..." className="px-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs outline-none" />
              </div>
           </div>
           <div className="p-8 text-center text-slate-500">
              <Users size={48} className="mx-auto mb-4 opacity-20" />
              <p>User database is currently loading...</p>
              <p className="text-xs mt-2">Connecting to secure storage cluster...</p>
           </div>
        </div>

        {/* Audit Log */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
           <h3 className="font-bold mb-6 flex items-center gap-2">
             <Clock className="text-gold" size={18} />
             System Logs
           </h3>
           <div className="space-y-6">
             {recentActivities.map((log, i) => (
               <div key={i} className="flex gap-3">
                 <div className="w-1 h-10 bg-slate-800 rounded-full shrink-0" />
                 <div>
                   <div className="text-xs font-bold text-slate-200">{log.action}</div>
                   <div className="text-[10px] text-slate-500 mt-1">{log.user} • {log.time}</div>
                 </div>
               </div>
             ))}
           </div>
           <button className="w-full mt-8 py-3 border border-slate-800 rounded-2xl text-sm font-bold hover:bg-slate-800 transition-colors">
             View Full Audit Log
           </button>
        </div>
      </div>
    </div>
  );
};

const Clock = ({ size, className }: { size: number, className: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

export default Admin;