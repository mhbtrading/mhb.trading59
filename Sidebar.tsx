import React from 'react';
import { ActiveView, Language } from '../types';

interface SidebarProps {
  currentView: ActiveView;
  setCurrentView: (view: ActiveView) => void;
  lang: Language;
  onOpenDeposit: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  setCurrentView,
  lang,
  onOpenDeposit
}) => {
  const isRtl = lang === 'ar';

  const menuItems = [
    {
      id: 'owner_portal' as ActiveView,
      icon: 'verified_user',
      labelAr: 'لوحة التحكم للمالك (Master Portal)',
      labelEn: 'Owner Master Portal'
    },
    {
      id: 'dashboard' as ActiveView,
      icon: 'dashboard',
      labelAr: 'لوحة التحكم',
      labelEn: 'Dashboard'
    },
    {
      id: 'incoming_funds' as ActiveView,
      icon: 'move_to_inbox',
      labelAr: 'تتبع الأموال الواردة',
      labelEn: 'Incoming Funds'
    },
    {
      id: 'wallet_control' as ActiveView,
      icon: 'admin_panel_settings',
      labelAr: 'التحكم بالمحفظة والتنبيهات',
      labelEn: 'Wallet Control & Alerts'
    },
    {
      id: 'plans' as ActiveView,
      icon: 'analytics',
      labelAr: 'خطط الاستثمار',
      labelEn: 'Investment Plans'
    },
    {
      id: 'trading' as ActiveView,
      icon: 'monitoring',
      labelAr: 'الأسواق والتداول',
      labelEn: 'Markets & Trade'
    },
    {
      id: 'wallet' as ActiveView,
      icon: 'account_balance_wallet',
      labelAr: 'المحفظة',
      labelEn: 'Wallet'
    },
    {
      id: 'landing' as ActiveView,
      icon: 'home',
      labelAr: 'الصفحة الرئيسية',
      labelEn: 'Home Landing'
    }
  ];

  return (
    <aside className={`hidden md:flex flex-col h-[calc(100vh-64px)] p-4 gap-2 bg-[#171c22] fixed ${isRtl ? 'right-0 border-l' : 'left-0 border-r'} top-16 w-[260px] lg:w-[280px] border-[#414755]/50 z-40 select-none`}>
      {/* User Badge Profile */}
      <div className="flex items-center gap-3 mb-6 p-2 rounded-xl bg-[#1b2026] border border-[#414755]/40 shadow-sm">
        <div className="w-11 h-11 rounded-xl bg-[#4b8eff] flex items-center justify-center shrink-0 shadow-md shadow-[#4b8eff]/20">
          <span className="material-symbols-outlined text-[#001a41] text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            account_balance
          </span>
        </div>
        <div className="overflow-hidden">
          <h2 className="text-[#dee3eb] font-bold text-sm truncate">
            {isRtl ? 'المستثمر المحترف' : 'Pro Investor'}
          </h2>
          <p className="text-[#c1c6d7] text-xs flex items-center gap-1 mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#44e092]" />
            {isRtl ? 'عضوية بريميوم' : 'Premium Member'}
          </p>
        </div>
      </div>

      {/* Main Navigation Links */}
      <nav className="flex-1 flex flex-col gap-1.5">
        <div className="px-2 mb-1">
          <span className="text-[10px] text-[#8b90a0] font-bold uppercase tracking-wider">
            {isRtl ? 'القائمة الرئيسية' : 'Main Menu'}
          </span>
        </div>

        {menuItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-150 text-right ${
                isActive
                  ? 'bg-[#30353c] text-[#adc6ff] font-bold shadow-sm border-r-4 border-[#4b8eff]'
                  : 'text-[#c1c6d7] hover:text-[#dee3eb] hover:bg-[#252a31]'
              }`}
            >
              <span 
                className="material-symbols-outlined text-xl" 
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              <span className="text-sm">
                {isRtl ? item.labelAr : item.labelEn}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Quick Actions & Help Footer */}
      <div className="mt-auto pt-3 border-t border-[#414755]/50 flex flex-col gap-2">
        <button
          onClick={onOpenDeposit}
          className="w-full bg-[#4b8eff] text-[#001a41] font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-[#4b8eff]/20"
        >
          <span className="material-symbols-outlined text-lg">add_circle</span>
          <span>{isRtl ? 'إيداع أموال' : 'Deposit Funds'}</span>
        </button>

        <a
          href="#help"
          onClick={(e) => {
            e.preventDefault();
            alert(isRtl ? 'مركز المساعدة متصل والدعم الفني 24/7 جاهز لمساعدتك!' : 'Support desk is online 24/7 to assist you!');
          }}
          className="flex items-center gap-3 p-2.5 text-[#c1c6d7] hover:text-[#dee3eb] hover:bg-[#252a31] transition-all rounded-xl text-xs"
        >
          <span className="material-symbols-outlined text-lg">help</span>
          <span>{isRtl ? 'مركز المساعدة 24/7' : '24/7 Help Center'}</span>
        </a>
      </div>
    </aside>
  );
};
