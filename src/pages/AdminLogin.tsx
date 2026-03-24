import React, { useState } from 'react';
import { useAppContext } from '../AppContext';
import { Lock, Mail, ArrowRight, Languages } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export const AdminLogin: React.FC = () => {
  const { login, t, language, setLanguage } = useAppContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'admin@example.com' && password === 'admin123') {
      login(email);
      toast.success('Welcome back, Admin!');
    } else {
      toast.error('Invalid credentials');
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'am' : 'en');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col relative overflow-hidden">
       <div className="absolute inset-0 z-0 opacity-10 pointer-events-none bg-[url('https://storage.googleapis.com/dala-prod-public-storage/generated-images/47f7f6e4-8583-4ea9-a91c-d0d131bd67b8/background-image-f745cd0a-1774375605511.webp')] bg-cover bg-center" />
      
      <header className="max-w-7xl mx-auto w-full px-4 h-20 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-200 flex items-center justify-center">
            <Lock className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-slate-900 text-xl tracking-tight">Admin Portal</span>
        </div>
        <button
          onClick={toggleLanguage}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl border-2 border-white bg-white/50 backdrop-blur-sm hover:bg-white text-slate-700 font-bold text-sm transition-all shadow-sm"
        >
          <Languages className="w-4 h-4" />
          {language === 'en' ? 'አማርኛ' : 'English'}
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full"
        >
          <div className="bg-white/80 backdrop-blur-md rounded-[2.5rem] shadow-2xl border border-white p-8 md:p-12">
            <div className="mb-10 text-center">
              <h2 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">{t('adminLogin')}</h2>
              <p className="text-slate-500 font-semibold">{t('login')} to manage your members</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">{t('email')}</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@example.com"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50/50 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all text-slate-900 placeholder:text-slate-400 font-bold"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">{t('password')}</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50/50 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all text-slate-900 placeholder:text-slate-400 font-bold"
                    required
                  />
                </div>
              </div>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-4.5 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 group shadow-xl shadow-indigo-100 mt-6"
              >
                {t('login')}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </form>
          </div>
          
          <div className="mt-10 text-center">
            <span className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-slate-500 text-xs font-bold border border-white shadow-sm">
               Demo account: admin@example.com / admin123
            </span>
          </div>
        </motion.div>
      </main>
    </div>
  );
};