/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState } from 'react';
import Header from './components/Header';
import StrategicInsightsPanel from './components/StrategicInsightsPanel';
import Visualizations from './components/Visualizations';
import LoginModal from './components/LoginModal';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const handleLoginSuccess = (message: string) => {
    setIsLoginModalOpen(false);
    setIsAdminMode(true);
    showToast(message);
  };

  return (
    <motion.div 
        className={`min-h-screen transition-all duration-400 ${isAdminMode ? 'admin-mode' : 'user-mode'}`}
        initial={false}
        animate={{ backgroundColor: isAdminMode ? '#070E14' : '#F9FAFB' }}
    >
      <Header 
        isAdminMode={isAdminMode} 
        onOpenLogin={() => setIsLoginModalOpen(true)}
        onSignOut={() => setIsAdminMode(false)}
      />
      
      <main className="p-8 max-w-7xl mx-auto grid grid-cols-12 gap-8">
        
        {isAdminMode ? (
            <div className="col-span-8 flex flex-col gap-6">
                <StrategicInsightsPanel />
                <Visualizations isAdminMode={isAdminMode} />
            </div>
        ) : (
            <div className="col-span-12">
                <h2 className="text-3xl font-bold mb-8 text-[var(--klm-dark)]">Dashboard</h2>
                <Visualizations isAdminMode={isAdminMode} />
            </div>
        )}
        
        {isAdminMode && (
          <div className="col-span-4">
            <div className="glass-card p-6">
                <h2 className="bebas text-lg tracking-wider text-white">Compliance Scorecard</h2>
            </div>
          </div>
        )}
      </main>

      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)}
        onSuccess={handleLoginSuccess}
      />

      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className={`fixed bottom-6 right-6 ${isAdminMode ? 'bg-[#00C6FF] text-black' : 'bg-[var(--klm-dark)] text-white'} px-6 py-3 rounded-full font-bold shadow-lg z-[60]`}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
