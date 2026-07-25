import React from 'react';
import { ActiveView, Language } from '../types';

interface MobileNavProps {
  currentView: ActiveView;
  setCurrentView: (view: ActiveView) => void;
  lang: Language;
}

export const MobileNav: React.FC<MobileNavProps> = ({
  currentView,
  setCurrentView,
  lang
}) => {
  const isRtl = lang === 'ar';

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#1b2026] border-t border-[#414755] flex justify-around items-center z-50 px-2 shadow-2xl select-none">
      <button
        onClick={() => setCurrentView('dashboard')}
        className={`flex flex-col items-center gap-0.5 text-xs transition-colors ${
          currentView === 'dashboard' ? 'text-[#4b8eff] font-bold' : 'text-[#c1c6d7]'
        }`}
      >
        <span className="material-symbols-outlined text-xl">dashboard</span>
        <span className="text-[10px]">{isRtl ? 'الرئيسية' : 'Home'}</span>
      </button>

      <button
        onClick={() => setCurrentView('incoming_funds')}
        className={`flex flex-col items-center gap-0.5 text-xs transition-colors ${
          currentView === 'incoming_funds' ? 'text-[#4b8eff] font-bold' : 'text-[#c1c6d7]'
        }`}
      >
        <span className="material-symbols-outlined text-xl">move_to_inbox</span>
        <span className="text-[10px]">{isRtl ? 'تتبع' : 'Track'}</span>
      </button>

      {/* Floating Center Action Button for Trading */}
      <button
        onClick={() => setCurrentView('trading')}
        className="relative -top-4 w-12 h-12 bg-gradient-to-tr from-[#005bc1] to-[#4b8eff] rounded-full flex items-center justify-center text-[#001a41] shadow-xl shadow-[#4b8eff]/30 ring-4 ring-[#0f1419] active:scale-95 transition-transform"
        title={isRtl ? "التداول المتقدم" : "Trade"}
      >
        <span className="material-symbols-outlined text-white text-2xl font-bold">swap_horiz</span>
      </button>

      <button
        onClick={() => setCurrentView('wallet_control')}
        className={`flex flex-col items-center gap-0.5 text-xs transition-colors ${
          currentView === 'wallet_control' ? 'text-[#ffb4ab] font-bold' : 'text-[#c1c6d7]'
        }`}
      >
        <span className="material-symbols-outlined text-xl">admin_panel_settings</span>
        <span className="text-[10px]">{isRtl ? 'التحكم' : 'Control'}</span>
      </button>

      <button
        onClick={() => setCurrentView('owner_portal')}
        className={`flex flex-col items-center gap-0.5 text-xs transition-colors ${
          currentView === 'owner_portal' ? 'text-[#ffb4ab] font-bold' : 'text-[#c1c6d7]'
        }`}
      >
        <span className="material-symbols-outlined text-xl">verified_user</span>
        <span className="text-[10px]">{isRtl ? 'المالك' : 'Owner'}</span>
      </button>

      <button
        onClick={() => setCurrentView('wallet')}
        className={`flex flex-col items-center gap-0.5 text-xs transition-colors ${
          currentView === 'wallet' ? 'text-[#4b8eff] font-bold' : 'text-[#c1c6d7]'
        }`}
      >
        <span className="material-symbols-outlined text-xl">account_balance_wallet</span>
        <span className="text-[10px]">{isRtl ? 'المحفظة' : 'Wallet'}</span>
      </button>
    </nav>
  );
};
