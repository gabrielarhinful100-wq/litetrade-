import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  Clock,
  ChevronRight,
  PlusCircle,
  ArrowUpRight,
  ArrowDownLeft,
  Filter,
  Search,
  LayoutGrid,
  List as ListIcon
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useSound } from '../context/SoundContext';

const generateMockData = () => {
  return Array.from({ length: 20 }).map((_, i) => ({
    time: `${i}:00`,
    price: 1.0820 + Math.random() * 0.0050,
  }));
};

const Dashboard: React.FC = () => {
  const { playSfx } = useSound();
  const [data, setData] = useState(generateMockData());
  const [view, setView] = useState<'chart' | 'list'>('chart');

  // Update data periodically to simulate "Live"
  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => {
        const newData = [...prev.slice(1)];
        const lastPrice = prev[prev.length - 1].price;
        newData.push({
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          price: lastPrice + (Math.random() - 0.5) * 0.001,
        });
        return newData;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { label: 'Total Balance', value: '$45,820.50', change: '+12.5%', isUp: true },
    { label: 'Equity', value: '$42,310.00', change: '+2.1%', isUp: true },
    { label: 'Floating P/L', value: '-$320.10', change: '-5.2%', isUp: false },
    { label: 'Margin Level', value: '450.2%', change: 'Safe', isUp: true },
  ];

  const watchlist = [
    { pair: 'EUR/USD', price: '1.0842', change: '+0.12%', isUp: true },
    { pair: 'GBP/USD', price: '1.2654', change: '-0.05%', isUp: false },
    { pair: 'USD/JPY', price: '148.21', change: '+0.45%', isUp: true },
    { pair: 'AUD/USD', price: '0.6542', change: '-0.21%', isUp: false },
    { pair: 'XAU/USD', price: '2,034.50', change: '+0.15%', isUp: true },
  ];

  const trades = [
    { id: '#12345', pair: 'EUR/USD', type: 'BUY', size: '1.00', entry: '1.0830', current: '1.0842', pl: '+$120.00' },
    { id: '#12346', pair: 'USD/JPY', type: 'SELL', size: '0.50', entry: '148.00', current: '148.21', pl: '-$105.00' },
  ];

  return (
    <div className="max-w-[1600px] mx-auto p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Sidebar / Watchlist (Hidden on mobile, usually) */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold">Market Watch</h3>
            <button className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-500">
              <PlusCircle size={18} />
            </button>
          </div>
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input
              type="text"
              placeholder="Search pairs..."
              className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm outline-none"
            />
          </div>
          <div className="space-y-1">
            {watchlist.map((item, i) => (
              <button
                key={i}
                onClick={() => playSfx('click')}
                className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-800/50 transition-colors group"
              >
                <div className="text-left">
                  <div className="font-bold text-sm">{item.pair}</div>
                  <div className="text-xs text-slate-500">Forex • 1h</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-sm">{item.price}</div>
                  <div className={`text-xs ${item.isUp ? 'text-emerald-500' : 'text-red-500'}`}>
                    {item.change}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-gold/10 to-transparent border border-gold/20 rounded-2xl p-6">
          <h4 className="text-gold font-bold mb-2">Institutional Signals</h4>
          <p className="text-xs text-slate-400 mb-4">Our AI-driven analysis indicates a strong BUY trend for EUR/USD.</p>
          <button className="w-full py-2 bg-gold text-slate-950 text-xs font-bold rounded-lg hover:brightness-110">
            View Analysis
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="lg:col-span-3 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-900 border border-slate-800 p-4 rounded-2xl"
            >
              <div className="text-xs font-medium text-slate-500 uppercase mb-1">{stat.label}</div>
              <div className="text-xl font-bold">{stat.value}</div>
              <div className={`text-xs mt-1 flex items-center gap-1 ${stat.isUp ? 'text-emerald-500' : 'text-red-500'}`}>
                {stat.isUp ? <ArrowUpRight size={12} /> : <ArrowDownLeft size={12} />}
                {stat.change}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-bold">EUR/USD</h2>
                <span className="px-2 py-1 rounded bg-slate-800 text-xs font-bold text-slate-400">LIVE</span>
              </div>
              <div className="flex items-center gap-4 mt-1">
                <span className="text-3xl font-mono font-bold text-emerald-400">1.08422</span>
                <span className="text-sm text-emerald-500">+0.00124 (0.11%)</span>
              </div>
            </div>
            <div className="flex items-center bg-slate-950 border border-slate-800 rounded-xl p-1 gap-1">
              {['1M', '5M', '15M', '1H', '4H', '1D'].map(tf => (
                <button
                  key={tf}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${tf === '1H' ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis
                  dataKey="time"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: '#64748b' }}
                />
                <YAxis
                  domain={['auto', 'auto']}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: '#64748b' }}
                  orientation="right"
                />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                  itemStyle={{ color: '#fbbf24' }}
                />
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke="#fbbf24"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorPrice)"
                  animationDuration={1000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6">
             <button
               onClick={() => playSfx('click')}
               className="py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl transition-all active:scale-95 shadow-lg shadow-emerald-900/20"
             >
               BUY / LONG
             </button>
             <button
               onClick={() => playSfx('click')}
               className="py-4 bg-red-600 hover:bg-red-500 text-white font-bold rounded-2xl transition-all active:scale-95 shadow-lg shadow-red-900/20"
             >
               SELL / SHORT
             </button>
          </div>
        </div>

        {/* Open Trades */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-slate-800 flex items-center justify-between">
            <h3 className="font-bold flex items-center gap-2">
              <Clock size={18} className="text-gold" />
              Open Positions
            </h3>
            <button className="text-xs text-gold font-bold hover:underline">Close All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-950/50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                  <th className="px-4 py-3">Asset</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Size</th>
                  <th className="px-4 py-3">Entry</th>
                  <th className="px-4 py-3">Current</th>
                  <th className="px-4 py-3">Profit/Loss</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {trades.map((trade) => (
                  <tr key={trade.id} className="text-sm hover:bg-slate-800/30 transition-colors">
                    <td className="px-4 py-4 font-bold">{trade.pair}</td>
                    <td className="px-4 py-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${trade.type === 'BUY' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                        {trade.type}
                      </span>
                    </td>
                    <td className="px-4 py-4 font-mono">{trade.size}</td>
                    <td className="px-4 py-4 font-mono">{trade.entry}</td>
                    <td className="px-4 py-4 font-mono">{trade.current}</td>
                    <td className={`px-4 py-4 font-bold ${trade.pl.startsWith('+') ? 'text-emerald-500' : 'text-red-500'}`}>
                      {trade.pl}
                    </td>
                    <td className="px-4 py-4 text-right">
                      <button className="text-xs bg-slate-800 hover:bg-slate-700 px-3 py-1 rounded-lg">Close</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;