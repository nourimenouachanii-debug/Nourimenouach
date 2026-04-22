import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (message: string) => void;
}

const credentials = {
  'klm.admin': { password: 'BrandDirector2025', welcome: 'Welcome, Brand Director.' },
  'nourimenouachani': { password: 'Nourimen5', welcome: 'Welcome, Nourimen.' },
};

export default function LoginModal({ isOpen, onClose, onSuccess }: LoginModalProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = credentials[username as keyof typeof credentials];
    if (user && user.password === password) {
      onSuccess(user.welcome);
    } else {
      setError('Invalid credentials. Access denied.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#070E14] border border-[#00C6FF]/30 p-8 rounded-lg w-96 relative"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-white/40"><X size={20}/></button>
        <h2 className="bebas text-center text-white text-xl mb-2">KLM Brand Command Center</h2>
        <p className="text-center text-[#00C6FF] text-xs mb-6 uppercase tracking-widest">— Restricted Access —</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)}
            className="w-full bg-[#0B1A24] text-white p-3 rounded border border-[#00C6FF]/30 focus:border-[#00C6FF] outline-none"
          />
          <input 
            type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)}
            className="w-full bg-[#0B1A24] text-white p-3 rounded border border-[#00C6FF]/30 focus:border-[#00C6FF] outline-none"
          />
          {error && <p className="text-red-500 text-xs text-center">{error}</p>}
          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-[#00A1DE] to-[#00C6FF] text-white py-3 rounded font-bold shadow-[0_0_10px_rgba(0,198,255,0.4)] hover:shadow-[0_0_20px_rgba(0,198,255,0.6)]"
          >
            Sign in to Command Center
          </button>
        </form>
      </motion.div>
    </div>
  );
}
