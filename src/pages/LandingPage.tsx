import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Globe, Zap, ArrowRight, BarChart3, Lock, Users, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';
import LiveTicker from '../components/LiveTicker';
import { useSound } from '../context/SoundContext';

const LandingPage: React.FC = () => {
  const { playSfx } = useSound();

  const features = [
    { icon: <Shield className="text-gold" />, title: 'Bank-Grade Security', desc: 'Fully encrypted transactions with 2FA and multi-sig wallet security.' },
    { icon: <Globe className="text-gold" />, title: 'Global Access', desc: 'Trade 50+ currency pairs from anywhere in the world with zero lag.' },
    { icon: <Zap className="text-gold" />, title: 'Lightning Fast', desc: 'Execute trades in milliseconds with our high-frequency engine.' },
    { icon: <CreditCard className="text-gold" />, title: 'Easy Funding', desc: 'Support for Visa, Crypto, Bank Transfer, and Mobile Money.' },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gold/5 blur-[120px] rounded-full -z-10" />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 pt-20 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-bold uppercase tracking-widest mb-6">
            Trusted by 2M+ Traders Globally
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            The Future of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gold to-white">Global Forex Trading</span>
          </h1>
          <p className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl mb-10">
            A premium, institutional-grade platform designed for both beginners and professional traders. Secure, fast, and transparent.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              onClick={() => playSfx('click')}
              className="w-full sm:w-auto px-8 py-4 bg-gold text-slate-950 rounded-full font-bold text-lg shadow-xl shadow-gold/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              Start Trading Now <ArrowRight size={20} />
            </Link>
            <Link
              to="/markets"
              onClick={() => playSfx('click')}
              className="w-full sm:w-auto px-8 py-4 bg-slate-900 border border-slate-800 text-white rounded-full font-bold text-lg hover:bg-slate-800 transition-all"
            >
              View Markets
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Live Phaser Ticker */}
      <div className="border-y border-slate-800 bg-slate-950/50 backdrop-blur-sm overflow-hidden">
        <LiveTicker />
      </div>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: 'Daily Volume', value: '$4.2B+' },
            { label: 'Users Active', value: '850K+' },
            { label: 'Execution Speed', value: '<2ms' },
            { label: 'Support', value: '24/7' },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-slate-500 text-sm font-medium uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 py-20 border-t border-slate-900">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-slate-900/40 border border-slate-800 backdrop-blur-sm"
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center mb-6">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-slate-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="max-w-5xl mx-auto px-4 py-32 text-center">
        <div className="p-12 rounded-[3rem] bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 blur-[80px] rounded-full" />
          <h2 className="text-4xl font-bold mb-6">Ready to maximize your portfolio?</h2>
          <p className="text-slate-400 mb-10 max-w-lg mx-auto">
            Join thousands of traders who have already switched to Global Forex. Sign up today and get a $50 welcome bonus.
          </p>
          <Link
            to="/register"
            className="px-10 py-4 bg-gold text-slate-950 rounded-full font-bold text-lg shadow-xl shadow-gold/20 inline-flex items-center gap-2 hover:scale-105 transition-transform"
          >
            Create Your Account
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;