import React, { useState } from 'react';
import { ActiveView, Language, UserPortfolio, LiveSignalAlert, AuthUser } from '../types';

interface NavbarProps {
  currentView: ActiveView;
  setCurrentView: (view: ActiveView) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  portfolio: UserPortfolio;
  onOpenDeposit: () => void;
  onOpenWithdraw: () => void;
  alerts: LiveSignalAlert[];
  currentUser: AuthUser | null;
  onOpenAuth: () => void;
  unreadWalletAlertsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  lang,
  setLang,
  portfolio,
  onOpenDeposit,
  onOpenWithdraw,
  alerts,
  currentUser,
  onOpenAuth,
  unreadWalletAlertsCount
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showWalletPopup, setShowWalletPopup] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const isRtl = lang === 'ar';

  return (
    <header className="sticky top-0 z-50 w-full bg-[#1b2026]/90 backdrop-blur-md border-b border-[#414755]/50 px-4 md:px-6 h-16 flex items-center justify-between">
      {/* Brand & Desktop Links */}
      <div className="flex items-center gap-6">
        <div 
          onClick={() => setCurrentView('landing')} 
          className="flex items-center gap-2.5 cursor-pointer group select-none"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#005bc1] to-[#4b8eff] flex items-center justify-center shadow-md shadow-[#4b8eff]/20 group-hover:scale-105 transition-transform">
            <span className="material-symbols-outlined text-white text-xl">candlestick_chart</span>
          </div>
          <div>
            <span className="font-bold text-xl tracking-tight text-[#adc6ff] flex items-center gap-1">
              MH Trade
            </span>
            <span className="text-[10px] text-[#ffb4ab] -mt-1 block font-extrabold tracking-wider uppercase">Financial</span>
          </div>
        </div>

        {/* Desktop View Switcher */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          <button
            onClick={() => setCurrentView('landing')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              currentView === 'landing' 
                ? 'bg-[#30353c] text-[#adc6ff] font-bold border-b-2 border-[#adc6ff]' 
                : 'text-[#c1c6d7] hover:text-white hover:bg-[#252a31]'
            }`}
          >
            {isRtl ? 'الرئيسية' : 'Home'}
          </button>
          <button
            onClick={() => setCurrentView('trading')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              currentView === 'trading' 
                ? 'bg-[#30353c] text-[#adc6ff] font-bold border-b-2 border-[#adc6ff]' 
                : 'text-[#c1c6d7] hover:text-white hover:bg-[#252a31]'
            }`}
          >
            {isRtl ? 'الأسواق والتداول' : 'Markets & Trading'}
          </button>
          <button
            onClick={() => setCurrentView('plans')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              currentView === 'plans' 
                ? 'bg-[#30353c] text-[#adc6ff] font-bold border-b-2 border-[#adc6ff]' 
                : 'text-[#c1c6d7] hover:text-white hover:bg-[#252a31]'
            }`}
          >
            {isRtl ? 'خطط الاستثمار' : 'Investment Plans'}
          </button>
          <button
            onClick={() => setCurrentView('dashboard')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              currentView === 'dashboard' 
                ? 'bg-[#30353c] text-[#adc6ff] font-bold border-b-2 border-[#adc6ff]' 
                : 'text-[#c1c6d7] hover:text-white hover:bg-[#252a31]'
            }`}
          >
            {isRtl ? 'لوحة التحكم' : 'Dashboard'}
          </button>

          {/* OWNER PORTAL DIRECT BUTTON */}
          <button
            onClick={() => setCurrentView('owner_portal')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 font-bold ${
              currentView === 'owner_portal' 
                ? 'bg-[#ffb4ab] text-[#001a41] border-b-2 border-[#ffb4ab] shadow-md' 
                : 'bg-[#ffb4ab]/10 text-[#ffb4ab] hover:bg-[#ffb4ab]/20 border border-[#ffb4ab]/30'
            }`}
          >
            <span className="material-symbols-outlined text-base">verified_user</span>
            <span>{isRtl ? 'لوحة المالك (Owner Portal)' : 'Owner Portal'}</span>
          </button>

          <button
            onClick={() => setCurrentView('incoming_funds')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 ${
              currentView === 'incoming_funds' 
                ? 'bg-[#30353c] text-[#adc6ff] font-bold border-b-2 border-[#adc6ff]' 
                : 'text-[#c1c6d7] hover:text-white hover:bg-[#252a31]'
            }`}
          >
            <span className="material-symbols-outlined text-base">move_to_inbox</span>
            <span>{isRtl ? 'تتبع الأموال' : 'Incoming Funds'}</span>
          </button>
          <button
            onClick={() => setCurrentView('wallet_control')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 ${
              currentView === 'wallet_control' 
                ? 'bg-[#30353c] text-[#ffb4ab] font-bold border-b-2 border-[#ffb4ab]' 
                : 'text-[#c1c6d7] hover:text-white hover:bg-[#252a31]'
            }`}
          >
            <span className="material-symbols-outlined text-base">admin_panel_settings</span>
            <span>{isRtl ? 'التحكم بالمحفظة' : 'Wallet Control'}</span>
            {unreadWalletAlertsCount > 0 && (
              <span className="bg-[#ffb4ab] text-[#001a41] text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                {unreadWalletAlertsCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setCurrentView('wallet')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              currentView === 'wallet' 
                ? 'bg-[#30353c] text-[#adc6ff] font-bold border-b-2 border-[#adc6ff]' 
                : 'text-[#c1c6d7] hover:text-white hover:bg-[#252a31]'
            }`}
          >
            {isRtl ? 'المحفظة' : 'Wallet'}
          </button>
        </nav>
      </div>

      {/* Search Input & Quick Controls */}
      <div className="flex items-center gap-3">
        {/* Search Bar */}
        <div className="relative hidden lg:block w-52 xl:w-64">
          <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[#8b90a0] text-lg pointer-events-none">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isRtl ? "بحث عن أصول..." : "Search assets..."}
            className="w-full bg-[#30353c] border border-[#414755]/60 text-sm text-[#dee3eb] pr-9 pl-3 py-1.5 rounded-lg focus:outline-none focus:border-[#4b8eff] transition-colors placeholder-[#8b90a0]"
          />
        </div>

        {/* Notifications Button & Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowWalletPopup(false);
            }}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#c1c6d7] hover:text-white hover:bg-[#30353c] transition-colors relative"
            title={isRtl ? "الإشعارات" : "Notifications"}
          >
            <span className="material-symbols-outlined text-xl">notifications</span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#ffb4ab] animate-ping" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#ffb4ab]" />
          </button>

          {showNotifications && (
            <div className={`absolute ${isRtl ? 'left-0' : 'right-0'} mt-2 w-80 glass-panel rounded-xl shadow-2xl border border-[#414755] p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150`}>
              <div className="flex justify-between items-center pb-2 mb-2 border-b border-[#414755]/50">
                <span className="font-bold text-sm text-[#dee3eb] flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[#4b8eff] text-base">notifications</span>
                  {isRtl ? 'تنبيهات السوق الحية' : 'Live Market Alerts'}
                </span>
                <span className="text-[11px] text-[#4b8eff] hover:underline cursor-pointer">
                  {isRtl ? 'تحديد الكل كتقروء' : 'Mark all read'}
                </span>
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {alerts.map((alert) => (
                  <div key={alert.id} className="bg-[#171c22] p-2.5 rounded-lg border border-[#414755]/40 hover:border-[#4b8eff]/40 transition-colors">
                    <div className="text-xs font-semibold text-[#dee3eb] leading-snug">
                      {isRtl ? alert.titleAr : alert.titleEn}
                    </div>
                    <div className="text-[10px] text-[#8b90a0] mt-1 flex justify-between items-center">
                      <span>{isRtl ? alert.timeAr : alert.timeEn}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                        alert.type === 'bullish' ? 'bg-[#00a665]/20 text-[#44e092]' : 'bg-[#4b8eff]/20 text-[#adc6ff]'
                      }`}>
                        {alert.type.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Wallet Balance Popup Toggle */}
        <div className="relative">
          <button
            onClick={() => {
              setShowWalletPopup(!showWalletPopup);
              setShowNotifications(false);
            }}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#c1c6d7] hover:text-white hover:bg-[#30353c] transition-colors"
            title={isRtl ? "محفظتي" : "My Wallet"}
          >
            <span className="material-symbols-outlined text-xl">account_balance_wallet</span>
          </button>

          {showWalletPopup && (
            <div className={`absolute ${isRtl ? 'left-0' : 'right-0'} mt-2 w-72 glass-panel rounded-xl shadow-2xl border border-[#414755] p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150`}>
              <div className="text-xs text-[#c1c6d7] mb-1">{isRtl ? 'إجمالي رصيد المحفظة' : 'Total Wallet Balance'}</div>
              <div className="text-2xl font-bold font-data-tabular text-[#adc6ff] mb-2">
                ${portfolio.balanceUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>
              <div className="flex items-center gap-1 text-xs text-[#44e092] font-semibold mb-4">
                <span className="material-symbols-outlined text-sm">trending_up</span>
                +{portfolio.profit24hPercentage}% (+${portfolio.profit24h.toLocaleString('en-US')}) {isRtl ? 'آخر 24 ساعة' : 'last 24h'}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setShowWalletPopup(false);
                    onOpenDeposit();
                  }}
                  className="bg-[#4b8eff] hover:bg-[#4b8eff]/90 text-[#001a41] py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 active:scale-95 transition-all"
                >
                  <span className="material-symbols-outlined text-base">add_circle</span>
                  {isRtl ? 'إيداع' : 'Deposit'}
                </button>
                <button
                  onClick={() => {
                    setShowWalletPopup(false);
                    onOpenWithdraw();
                  }}
                  className="bg-[#30353c] hover:bg-[#353a40] text-[#dee3eb] border border-[#414755] py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 active:scale-95 transition-all"
                >
                  <span className="material-symbols-outlined text-base">output</span>
                  {isRtl ? 'سحب' : 'Withdraw'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Language Switcher Button */}
        <button
          onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
          className="px-2.5 py-1 rounded-lg bg-[#252a31] hover:bg-[#30353c] border border-[#414755]/60 text-xs font-bold text-[#adc6ff] transition-colors flex items-center gap-1"
          title={isRtl ? "تغيير اللغة إلى الإنجليزية" : "Switch Language to Arabic"}
        >
          <span className="material-symbols-outlined text-sm">language</span>
          <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
        </button>

        {/* Quick Deposit Primary CTA */}
        <button
          onClick={onOpenDeposit}
          className="hidden sm:flex items-center gap-1.5 bg-[#4b8eff] hover:brightness-110 text-[#001a41] px-3.5 py-1.5 rounded-lg font-bold text-xs shadow-md shadow-[#4b8eff]/20 active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined text-base font-bold">add_circle</span>
          <span>{isRtl ? 'إيداع سريع' : 'Quick Deposit'}</span>
        </button>

        {/* User Auth Profile Trigger */}
        <button
          onClick={onOpenAuth}
          className="flex items-center gap-2 pl-1 border-r border-[#414755]/60 pr-2 hover:opacity-90 transition-opacity"
          title={isRtl ? "تسجيل الدخول بالبريد الألكتروني / OTP" : "Login via Email & OTP"}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#005bc1] to-[#4b8eff] flex items-center justify-center text-white text-xs font-bold shadow-sm relative">
            <span className="material-symbols-outlined text-base">person</span>
            {currentUser?.isLoggedIn && (
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#44e092] border-2 border-[#1b2026] rounded-full" />
            )}
          </div>
          <div className="hidden xl:flex flex-col text-right">
            <span className="text-[11px] font-bold text-[#dee3eb] truncate max-w-[110px]">
              {currentUser?.isLoggedIn ? currentUser.email : (isRtl ? 'تسجيل الدخول' : 'Sign In')}
            </span>
            <span className="text-[9px] text-[#adc6ff]">
              {currentUser?.isLoggedIn ? (isRtl ? 'رمز OTP مفعل' : 'OTP Active') : (isRtl ? 'كود بريدي' : 'Email Code')}
            </span>
          </div>
        </button>
      </div>
    </header>
  );
};
