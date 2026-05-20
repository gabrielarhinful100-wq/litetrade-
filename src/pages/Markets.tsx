import React from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, TrendingUp, TrendingDown, Clock, Globe } from 'lucide-react';
import LiveTicker from '../components/LiveTicker';

const Markets: React.FC = () => {
  const marketData = [
    { pair: 'EUR/USD', price: '1.0842', change: '+0.12%', high: '1.0855', low: '1.0810', vol: '1.2B', trend: 'up' },
    { pair: 'GBP/USD', price: '1.2654', change: '-0.05%', high: '1.2680', low: '1.2620', vol: '850M', trend: 'down' },
    { pair: 'USD/JPY', price: '148.21', change: '+0.45%', high: '148.50', low: '147.80', vol: '2.1B', trend: 'up' },
    { pair: 'AUD/USD', price: '0.6542', change: '-0.21%', high: '0.6580', low: '0.6510', vol: '420M', trend: 'down' },
    { pair: 'USD/CAD', price: '1.3450', change: '+0.08%', high: '1.3470', low: '1.3420', vol: '600M', trend: 'up' },
    { pair: 'NZD/USD', price: '0.6120', change: '-0.15%', high: '0.6150', low: '0.6100', vol: '310M', trend: 'down' },
    { pair: 'USD/CHF', price: '0.8845', change: '+0.02%', high: '0.8870', low: '0.8820', vol: '540M', trend: 'up' },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 lg:p-8 space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold">Global Markets</h1>
          <p className="text-slate-400 text-sm">Real-time forex market data and analytics</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
             <input
               type="text"
               placeholder="Search pairs..."
               className="pl-10 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl outline-none focus:border-gold/50"
             />
          </div>
          <button className="p-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-500">
            <Filter size={20} />
          </button>
        </div>
      </header>

      {/* Featured Sectors */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {['Major Pairs', 'Minor Pairs', 'Exotics', 'Commodities'].map((cat, i) => (
          <button key={i} className={`py-3 px-4 rounded-2xl border ${i === 0 ? 'bg-gold/10 border-gold/30 text-gold font-bold' : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-white transition-colors'}`}>
            {cat}
          </button>
        ))}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-[2rem] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-950/50 border-b border-slate-800 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-5">Currency Pair</th>
                <th className="px-6 py-5">Live Price</th>
                <th className="px-6 py-5">24h Change</th>
                <th className="px-6 py-5">24h High</th>
                <th className="px-6 py-5">24h Low</th>
                <th className="px-6 py-5">Volume</th>
                <th className="px-6 py-5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {marketData.map((m, i) => (
                <motion.tr
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover:bg-slate-800/30 transition-colors group"
                >
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                        <Globe size={16} className="text-slate-500 group-hover:text-gold" />
                      </div>
                      <span className="font-bold">{m.pair}</span>
                    </div>
                  </td>
                  <td className="px-6 py-6 font-mono font-bold text-lg">{m.price}</td>
                  <td className={`px-6 py-6 font-medium ${m.trend === 'up' ? 'text-emerald-500' : 'text-red-500'}`}>
                    <div className="flex items-center gap-1">
                      {m.trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                      {m.change}
                    </div>
                  </td>
                  <td className="px-6 py-6 text-slate-400 font-mono text-sm">{m.high}</td>
                  <td className="px-6 py-6 text-slate-400 font-mono text-sm">{m.low}</td>
                  <td className="px-6 py-6 text-slate-400 text-sm">{m.vol}</td>
                  <td className="px-6 py-6">
                    <button className="px-4 py-2 bg-slate-800 hover:bg-gold hover:text-slate-950 font-bold rounded-xl text-sm transition-all">
                      Trade
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Markets;