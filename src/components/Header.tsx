import { Lock, LogOut } from 'lucide-react';

interface HeaderProps {
    isAdminMode: boolean;
    onOpenLogin: () => void;
    onSignOut: () => void;
}

export default function Header({ isAdminMode, onOpenLogin, onSignOut }: HeaderProps) {
  return (
    <header className={`h-16 flex items-center justify-between px-8 ${isAdminMode ? 'bg-[#0B1A24] border-b border-[#00C6FF]/20' : 'bg-white border-b border-gray-200 shadow-sm'}`}>
      <div className="flex items-center gap-6">
        <h1 className={`font-bold text-xl tracking-tight ${isAdminMode ? 'text-white bebas' : 'text-[var(--klm-blue)]'}`}>KLM Brand Management</h1>
      </div>
      
      <div className="flex items-center gap-4">
        {isAdminMode ? (
            <button 
                onClick={onSignOut}
                className="flex items-center gap-2 px-4 py-1.5 text-xs text-white/70 hover:text-white transition-colors border border-white/20 rounded-full"
            >
                <LogOut size={14} /> Sign Out
            </button>
        ) : (
            <button 
                onClick={onOpenLogin}
                className="flex items-center gap-2 px-4 py-1.5 text-xs text-[var(--klm-dark)] hover:text-[var(--klm-blue)] transition-colors font-medium"
            >
                <Lock size={16} /> Admin Access
            </button>
        )}
      </div>
    </header>
  );
}
