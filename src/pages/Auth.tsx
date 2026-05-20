import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Github, Chrome, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import { useSound } from '../context/SoundContext';

interface AuthProps {
  type: 'login' | 'register';
  setAuth: (val: boolean) => void;
}

const Auth: React.FC<AuthProps> = ({ type, setAuth }) => {
  const [isLogin, setIsLogin] = useState(type === 'login');
  const [loading, setLoading] = useState(false);
  const { playSfx } = useSound();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    playSfx('click');

    // Simulate Auth
    setTimeout(() => {
      setLoading(false);
      setAuth(true);
      playSfx('success');
      toast.success(isLogin ? 'Successfully logged in!' : 'Account created successfully!');
    }, 1500);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-3xl rounded-full" />

        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">{isLogin ? 'Welcome Back' : 'Join Global Forex'}</h2>
          <p className="text-slate-400">
            {isLogin ? 'Access your institutional trading dashboard' : 'Start your financial journey today'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input
                  required
                  type="text"
                  placeholder="John Doe"
                  className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-gold/20 focus:border-gold/50 outline-none transition-all"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input
                required
                type="email"
                placeholder="trader@example.com"
                className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-gold/20 focus:border-gold/50 outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input
                required
                type="password"
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-gold/20 focus:border-gold/50 outline-none transition-all"
              />
            </div>
          </div>

          {isLogin && (
            <div className="text-right">
              <button type="button" className="text-xs text-gold hover:underline">Forgot password?</button>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gold text-slate-950 font-bold rounded-xl shadow-lg shadow-gold/20 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
            ) : (
              <>{isLogin ? 'Login to Account' : 'Create Account'} <ArrowRight size={18} /></>
            )}
          </button>
        </form>

        <div className="mt-8 flex items-center gap-4">
          <div className="flex-1 h-px bg-slate-800" />
          <span className="text-xs text-slate-500 uppercase font-bold">Or continue with</span>
          <div className="flex-1 h-px bg-slate-800" />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-2 p-3 rounded-xl border border-slate-800 hover:bg-slate-800 transition-colors">
            <Chrome size={18} /> Google
          </button>
          <button className="flex items-center justify-center gap-2 p-3 rounded-xl border border-slate-800 hover:bg-slate-800 transition-colors">
            <Github size={18} /> GitHub
          </button>
        </div>

        <p className="mt-8 text-center text-sm text-slate-400">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              playSfx('click');
            }}
            className="text-gold font-bold hover:underline"
          >
            {isLogin ? 'Register' : 'Login'}
          </button>
        </p>

        <div className="mt-6 p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 flex gap-3 text-xs text-blue-400 leading-relaxed">
           <AlertCircle className="shrink-0" size={14} />
           Institutional security measures are active. Your IP and session are being monitored for protection.
        </div>
      </motion.div>
    </div>
  );
};

export default Auth;