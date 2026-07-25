import React, { useState } from 'react';
import { Language, UserPortfolio, WalletAlert, IncomingFund, ManagedUserAccount, DepositAddressConfig, InvestmentPlan, MarketAsset, Transaction } from '../types';

interface OwnerPortalViewProps {
  lang: Language;
  portfolio: UserPortfolio;
  setPortfolio: React.Dispatch<React.SetStateAction<UserPortfolio>>;
  walletAlerts: WalletAlert[];
  setWalletAlerts: React.Dispatch<React.SetStateAction<WalletAlert[]>>;
  incomingFunds: IncomingFund[];
  setIncomingFunds: React.Dispatch<React.SetStateAction<IncomingFund[]>>;
  managedUsers: ManagedUserAccount[];
  setManagedUsers: React.Dispatch<React.SetStateAction<ManagedUserAccount[]>>;
  depositConfig: DepositAddressConfig;
  setDepositConfig: React.Dispatch<React.SetStateAction<DepositAddressConfig>>;
  plans: InvestmentPlan[];
  setPlans: React.Dispatch<React.SetStateAction<InvestmentPlan[]>>;
  assets: MarketAsset[];
  setAssets: React.Dispatch<React.SetStateAction<MarketAsset[]>>;
  transactions: Transaction[];
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;
  addToast: (title: string, message: string, type?: 'success' | 'error' | 'info') => void;
}

export const OwnerPortalView: React.FC<OwnerPortalViewProps> = ({
  lang,
  portfolio,
  setPortfolio,
  walletAlerts,
  setWalletAlerts,
  incomingFunds,
  setIncomingFunds,
  managedUsers,
  setManagedUsers,
  depositConfig,
  setDepositConfig,
  plans,
  setPlans,
  assets,
  setAssets,
  transactions,
  setTransactions,
  addToast
}) => {
  const isRtl = lang === 'ar';
  const [activeTab, setActiveTab] = useState<'overview' | 'trans' | 'users' | 'plans' | 'markets' | 'wallets' | 'vercel'>('overview');

  // Modal / Form state for user creation / editing
  const [editingUser, setEditingUser] = useState<ManagedUserAccount | null>(null);
  const [editingPlan, setEditingPlan] = useState<InvestmentPlan | null>(null);
  const [editingAsset, setEditingAsset] = useState<MarketAsset | null>(null);

  // Manual adjustment form
  const [adjEmail, setAdjEmail] = useState(managedUsers[0]?.email || 'mahmoudabdellah22321@gmail.com');
  const [adjAmount, setAdjAmount] = useState<number>(1000);
  const [adjType, setAdjType] = useState<'credit' | 'debit'>('credit');
  const [adjNote, setAdjNote] = useState('');

  // Vercel auto-sync simulation
  const [isDeploying, setIsDeploying] = useState(false);
  const [lastDeployed, setLastDeployed] = useState(new Date().toLocaleTimeString());

  // Calculations
  const totalUserBalances = managedUsers.reduce((sum, u) => sum + u.balanceUsd, 0);
  const totalInvested = managedUsers.reduce((sum, u) => sum + u.investedUsd, 0);
  const pendingTxs = walletAlerts.filter(a => a.status === 'pending');

  const handleManualAdjust = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adjAmount || adjAmount <= 0) return;

    const change = adjType === 'credit' ? adjAmount : -adjAmount;

    setManagedUsers(prev => prev.map(u => {
      if (u.email === adjEmail) {
        return {
          ...u,
          balanceUsd: Math.max(0, u.balanceUsd + change)
        };
      }
      return u;
    }));

    // If adjusting logged-in owner, update current portfolio as well
    if (adjEmail === 'mahmoudabdellah22321@gmail.com') {
      setPortfolio(prev => ({
        ...prev,
        balanceUsd: Math.max(0, prev.balanceUsd + change)
      }));
    }

    addToast(
      isRtl ? 'تم تطبيق تعديل الرصيد' : 'Balance Adjusted',
      isRtl ? `تم ${adjType === 'credit' ? 'إضافة' : 'خصم'} $${adjAmount.toLocaleString()} للحساب ${adjEmail}` : `$${adjAmount.toLocaleString()} ${adjType} applied to ${adjEmail}`
    );

    setAdjNote('');
  };

  const handleDistributeProfits = () => {
    let count = 0;
    setManagedUsers(prev => prev.map(u => {
      if (u.investedUsd > 0) {
        const dailyYield = u.investedUsd * 0.004; // 0.4% daily return
        count++;
        return {
          ...u,
          balanceUsd: u.balanceUsd + dailyYield,
          totalProfitUsd: u.totalProfitUsd + dailyYield
        };
      }
      return u;
    }));

    setPortfolio(prev => ({
      ...prev,
      balanceUsd: prev.balanceUsd + (prev.investedUsd * 0.004),
      profit24h: prev.profit24h + (prev.investedUsd * 0.004)
    }));

    addToast(
      isRtl ? '🚀 تم توزيع الأرباح اليومية تلقائياً' : '🚀 Daily Profit Distributed',
      isRtl ? `تم إيداع العائد اليومي لـ ${count} مستثمر بنجاح.` : `Daily ROI yield dispatched to ${count} active accounts.`
    );
  };

  const handleTriggerVercelBuild = () => {
    setIsDeploying(true);
    addToast(
      isRtl ? '⚡ جاري التحديث والتزامن مع Vercel' : '⚡ Syncing & Deploying to Vercel',
      isRtl ? 'جاري بناء التغييرات أوتوماتيكياً عبر Vercel Build Pipeline...' : 'Automatic CI/CD deployment triggered via GitHub/Vercel webhook...',
      'info'
    );

    setTimeout(() => {
      setIsDeploying(false);
      setLastDeployed(new Date().toLocaleTimeString());
      addToast(
        isRtl ? '✅ تم النشر المباشر بنجاح على Vercel' : '✅ Vercel Deployment Live',
        isRtl ? 'الموقع محدث بالكامل على السيرفر ومتاح للزوار تلقائياً.' : 'Site changes compiled and published live automatically.'
      );
    }, 2500);
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Top Banner & Header */}
      <div className="bg-gradient-to-r from-[#1b2026] via-[#1e2530] to-[#121922] border border-[#ffb4ab]/30 rounded-2xl p-5 md:p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#ffb4ab]/5 rounded-full filter blur-3xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-[#ffb4ab]/20 text-[#ffb4ab] text-xs font-bold px-2.5 py-1 rounded-full border border-[#ffb4ab]/30 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#ffb4ab] animate-ping" />
                {isRtl ? 'لوحة تحكم مالك المنصة (Site Owner Master Portal)' : 'Site Owner Master Portal'}
              </span>
              <span className="bg-[#44e092]/20 text-[#44e092] text-xs font-bold px-2.5 py-1 rounded-full border border-[#44e092]/30 flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">cloud_done</span>
                Vercel Auto-Sync Active
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
              <span>MH Trade</span>
              <span className="text-[#ffb4ab] font-light text-xl">| {isRtl ? 'مركز إدارة وسيط مالك الموقع' : 'Owner Operational Hub'}</span>
            </h1>
            <p className="text-[#c1c6d7] text-sm mt-1 max-w-2xl">
              {isRtl 
                ? 'تحكم كامل وشامل بكل زاوية في منصة MH Trade: إدارة سحوبات وإيداعات الأموال، الموافقة على الحسابات، تعديل خطط الأرباح والأسواق، والتحكم بالمحافظ الإلكترونية مع التحديث التلقائي المباشر على Vercel.'
                : 'Full direct ownership control over MH Trade: manage deposits/withdrawals, accounts approval, yield plans, market asset prices, and wallet configurations with automatic Vercel updates.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleTriggerVercelBuild}
              disabled={isDeploying}
              className="px-4 py-2 bg-gradient-to-r from-[#005bc1] to-[#4b8eff] text-white font-bold text-xs rounded-xl shadow-md hover:brightness-110 transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <span className={`material-symbols-outlined text-base ${isDeploying ? 'animate-spin' : ''}`}>
                {isDeploying ? 'sync' : 'cloud_upload'}
              </span>
              <span>{isDeploying ? (isRtl ? 'جاري البناء والنشر...' : 'Deploying to Vercel...') : (isRtl ? 'تحديث ونشر فوري (Vercel Deploy)' : 'Vercel Auto-Deploy')}</span>
            </button>

            <button
              onClick={handleDistributeProfits}
              className="px-4 py-2 bg-[#ffb4ab] text-[#001a41] font-extrabold text-xs rounded-xl shadow-md hover:bg-white transition-all flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-base">payments</span>
              <span>{isRtl ? 'توزيع الأرباح اليومية الآن' : 'Distribute Daily Yields'}</span>
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-5 border-t border-[#414755]/40">
          <div className="bg-[#12171e]/70 p-3.5 rounded-xl border border-[#414755]/40">
            <span className="text-xs text-[#c1c6d7] block mb-1">{isRtl ? 'إجمالي سيولة المنصة' : 'Total Platform Funds'}</span>
            <span className="text-lg font-black text-[#44e092] font-mono">${totalUserBalances.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
          </div>

          <div className="bg-[#12171e]/70 p-3.5 rounded-xl border border-[#414755]/40">
            <span className="text-xs text-[#c1c6d7] block mb-1">{isRtl ? 'إجمالي المبالغ المستثمرة' : 'Active Investments'}</span>
            <span className="text-lg font-black text-[#adc6ff] font-mono">${totalInvested.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
          </div>

          <div className="bg-[#12171e]/70 p-3.5 rounded-xl border border-[#414755]/40">
            <span className="text-xs text-[#c1c6d7] block mb-1">{isRtl ? 'طلبات قيد المراجعة والاعتماد' : 'Pending Review Alerts'}</span>
            <span className="text-lg font-black text-[#ffb4ab] font-mono">{pendingTxs.length} {isRtl ? 'طلب' : 'Requests'}</span>
          </div>

          <div className="bg-[#12171e]/70 p-3.5 rounded-xl border border-[#414755]/40">
            <span className="text-xs text-[#c1c6d7] block mb-1">{isRtl ? 'حالة السيرفر التلقائي' : 'Vercel Pipeline'}</span>
            <span className="text-xs font-bold text-[#44e092] flex items-center gap-1 mt-1">
              <span className="w-2 h-2 rounded-full bg-[#44e092]" />
              Synced ({lastDeployed})
            </span>
          </div>
        </div>
      </div>

      {/* Control Navigation Tabs */}
      <div className="flex items-center gap-1 p-1.5 bg-[#1b2026] border border-[#414755]/50 rounded-xl overflow-x-auto scrollbar-none text-xs font-bold">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-3.5 py-2 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
            activeTab === 'overview' ? 'bg-[#30353c] text-white shadow-sm' : 'text-[#c1c6d7] hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined text-base">dashboard</span>
          <span>{isRtl ? 'نظرة عامة وإدارة الرصيد' : 'Overview & Adjuster'}</span>
        </button>

        <button
          onClick={() => setActiveTab('trans')}
          className={`px-3.5 py-2 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
            activeTab === 'trans' ? 'bg-[#30353c] text-[#ffb4ab] shadow-sm' : 'text-[#c1c6d7] hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined text-base">swap_horiz</span>
          <span>{isRtl ? 'إدارة السحوبات والإيداعات' : 'Deposits & Withdrawals'}</span>
          {pendingTxs.length > 0 && (
            <span className="bg-[#ffb4ab] text-[#001a41] text-[10px] px-1.5 py-0.2 rounded-full font-bold">
              {pendingTxs.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('users')}
          className={`px-3.5 py-2 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
            activeTab === 'users' ? 'bg-[#30353c] text-[#adc6ff] shadow-sm' : 'text-[#c1c6d7] hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined text-base">manage_accounts</span>
          <span>{isRtl ? 'إدارة وتفعيل الحسابات' : 'Users & KYC Approval'}</span>
        </button>

        <button
          onClick={() => setActiveTab('plans')}
          className={`px-3.5 py-2 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
            activeTab === 'plans' ? 'bg-[#30353c] text-[#44e092] shadow-sm' : 'text-[#c1c6d7] hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined text-base">analytics</span>
          <span>{isRtl ? 'تعديل خطط الأرباح' : 'Profit Plans'}</span>
        </button>

        <button
          onClick={() => setActiveTab('markets')}
          className={`px-3.5 py-2 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
            activeTab === 'markets' ? 'bg-[#30353c] text-amber-300 shadow-sm' : 'text-[#c1c6d7] hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined text-base">candlestick_chart</span>
          <span>{isRtl ? 'الأسواق والأسعار المباشرة' : 'Markets Control'}</span>
        </button>

        <button
          onClick={() => setActiveTab('wallets')}
          className={`px-3.5 py-2 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
            activeTab === 'wallets' ? 'bg-[#30353c] text-cyan-300 shadow-sm' : 'text-[#c1c6d7] hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined text-base">account_balance_wallet</span>
          <span>{isRtl ? 'المحافظ الإلكترونية للإيداع' : 'Deposit Wallets'}</span>
        </button>

        <button
          onClick={() => setActiveTab('vercel')}
          className={`px-3.5 py-2 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
            activeTab === 'vercel' ? 'bg-[#30353c] text-purple-300 shadow-sm' : 'text-[#c1c6d7] hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined text-base">cloud_done</span>
          <span>{isRtl ? 'استضافة Vercel التلقائية' : 'Vercel Auto-Sync'}</span>
        </button>
      </div>

      {/* TAB 1: OVERVIEW & MANUAL BALANCE ADJUSTER */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Direct Balance Adjuster Panel */}
          <div className="lg:col-span-1 bg-[#1b2026] border border-[#ffb4ab]/40 rounded-2xl p-5 shadow-lg space-y-4">
            <div className="flex items-center gap-2 text-[#ffb4ab] font-extrabold text-base">
              <span className="material-symbols-outlined">edit_square</span>
              <h2>{isRtl ? 'تعديل رصيد حساب مباشر (Owner Power)' : 'Direct Balance Adjuster'}</h2>
            </div>
            <p className="text-xs text-[#c1c6d7]">
              {isRtl 
                ? 'يمكنك كمالك للموقع إضافة أو خصم أي مبلغ مالي فورياً لأي حساب مسجل في المنصة مع تسجيل الملاحظة.'
                : 'Directly credit or debit any user balance instantly on MH Trade.'}
            </p>

            <form onSubmit={handleManualAdjust} className="space-y-4 pt-2">
              <div>
                <label className="text-xs text-[#c1c6d7] block mb-1 font-medium">{isRtl ? 'اختر حساب المستخدم:' : 'Select Target User:'}</label>
                <select
                  value={adjEmail}
                  onChange={e => setAdjEmail(e.target.value)}
                  className="w-full bg-[#12171e] border border-[#414755] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#ffb4ab]"
                >
                  {managedUsers.map(u => (
                    <option key={u.id} value={u.email}>
                      {u.name} ({u.email}) - ${u.balanceUsd.toLocaleString()}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-[#c1c6d7] block mb-1 font-medium">{isRtl ? 'نوع العملية:' : 'Action Type:'}</label>
                  <select
                    value={adjType}
                    onChange={e => setAdjType(e.target.value as 'credit' | 'debit')}
                    className="w-full bg-[#12171e] border border-[#414755] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#ffb4ab]"
                  >
                    <option value="credit">{isRtl ? '➕ إضافة رصيد (Credit)' : '➕ Add Balance (Credit)'}</option>
                    <option value="debit">{isRtl ? '➖ خصم رصيد (Debit)' : '➖ Deduct Balance (Debit)'}</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-[#c1c6d7] block mb-1 font-medium">{isRtl ? 'المبلغ بالدولار ($):' : 'Amount ($):'}</label>
                  <input
                    type="number"
                    min="1"
                    value={adjAmount}
                    onChange={e => setAdjAmount(Number(e.target.value))}
                    className="w-full bg-[#12171e] border border-[#414755] rounded-xl px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-[#ffb4ab]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-[#c1c6d7] block mb-1 font-medium">{isRtl ? 'سبب أو ملاحظة العملية:' : 'Note / Reason:'}</label>
                <input
                  type="text"
                  placeholder={isRtl ? 'مثال: مكافأة مالك الموقع / تعديل إيداع محلي' : 'e.g. Owner Bonus Credit'}
                  value={adjNote}
                  onChange={e => setAdjNote(e.target.value)}
                  className="w-full bg-[#12171e] border border-[#414755] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#ffb4ab]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-[#ffb4ab] to-[#ff8c7a] text-[#001a41] font-black text-xs rounded-xl shadow-md hover:brightness-110 transition-all flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-base">published_with_changes</span>
                <span>{isRtl ? 'تنفيذ التعديل الفوري للرصيد' : 'Apply Instant Balance Override'}</span>
              </button>
            </form>
          </div>

          {/* Quick Logs & Recent Activity */}
          <div className="lg:col-span-2 bg-[#1b2026] border border-[#414755]/50 rounded-2xl p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-extrabold text-base text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-[#adc6ff]">history</span>
                <span>{isRtl ? 'سجل النشاطات والإيداعات الحديثة' : 'Live Platform Transaction Audit Log'}</span>
              </h2>
              <span className="text-xs text-[#c1c6d7]">{incomingFunds.length} {isRtl ? 'معاملة مسجلة' : 'Records'}</span>
            </div>

            <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
              {incomingFunds.map(fund => (
                <div key={fund.id} className="p-3 bg-[#12171e] rounded-xl border border-[#414755]/40 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      fund.status === 'completed' ? 'bg-[#44e092]/20 text-[#44e092]' : 'bg-amber-400/20 text-amber-400'
                    }`}>
                      <span className="material-symbols-outlined text-base">
                        {fund.method.includes('BTC') ? 'currency_bitcoin' : fund.method.includes('USDT') ? 'token' : 'credit_card'}
                      </span>
                    </div>
                    <div>
                      <div className="font-bold text-white flex items-center gap-2">
                        <span>{fund.sender}</span>
                        <span className="text-[10px] text-[#adc6ff] bg-[#002f6c] px-1.5 rounded">{fund.method}</span>
                      </div>
                      <div className="text-[11px] text-[#c1c6d7] font-mono mt-0.5">{fund.txHash} • {fund.timestamp}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="font-black text-sm text-[#44e092] font-mono block">+${fund.amountUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                    <span className={`text-[10px] font-bold ${fund.status === 'completed' ? 'text-[#44e092]' : 'text-amber-300'}`}>
                      {isRtl ? fund.statusAr : fund.statusEn}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DEPOSITS & WITHDRAWALS APPROVAL */}
      {activeTab === 'trans' && (
        <div className="bg-[#1b2026] border border-[#414755]/50 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-[#414755]/40 pb-3">
            <div>
              <h2 className="font-extrabold text-lg text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-[#ffb4ab]">approval</span>
                <span>{isRtl ? 'إدارة واعتماد طلبات السحب والإيداع' : 'Pending Deposits & Withdrawals Approval'}</span>
              </h2>
              <p className="text-xs text-[#c1c6d7] mt-0.5">
                {isRtl ? 'بصفتك المالك، يمكنك اعتماد التحويلات الفورية أو إلغائها بنقرة واحدة.' : 'Approve or reject pending client deposit & withdrawal payout requests.'}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {walletAlerts.map(alert => (
              <div key={alert.id} className="p-4 bg-[#12171e] rounded-xl border border-[#414755]/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                    alert.type === 'deposit' ? 'bg-[#44e092]/20 text-[#44e092]' : 'bg-[#ffb4ab]/20 text-[#ffb4ab]'
                  }`}>
                    <span className="material-symbols-outlined">
                      {alert.type === 'deposit' ? 'south_west' : 'north_east'}
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-white">{isRtl ? alert.titleAr : alert.titleEn}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        alert.status === 'pending' ? 'bg-amber-400/20 text-amber-300' :
                        alert.status === 'approved' ? 'bg-[#44e092]/20 text-[#44e092]' : 'bg-red-400/20 text-red-400'
                      }`}>
                        {alert.status.toUpperCase()}
                      </span>
                    </div>

                    <p className="text-xs text-[#c1c6d7] mt-1">{isRtl ? alert.messageAr : alert.messageEn}</p>
                    <div className="text-[11px] text-[#adc6ff] font-mono mt-1 flex items-center gap-3">
                      <span>Email: {alert.userEmail}</span>
                      <span>ID: {alert.txId}</span>
                      <span>{alert.timestamp}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-0 border-t md:border-0 border-[#414755]/40">
                  <span className="font-black text-lg font-mono text-white">${alert.amount.toLocaleString('en-US')}</span>

                  {alert.status === 'pending' ? (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setWalletAlerts(prev => prev.map(a => a.id === alert.id ? { ...a, status: 'approved' } : a));
                          addToast(isRtl ? 'تمت الموافقة والتحويل' : 'Request Approved', isRtl ? `تمت الموافقة على الطلب بقيمة $${alert.amount}` : `Approved $${alert.amount}`);
                        }}
                        className="px-3 py-1.5 bg-[#44e092] text-[#00210b] font-bold text-xs rounded-lg hover:brightness-110 transition-all flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-sm">check</span>
                        <span>{isRtl ? 'موافقة واعتماد' : 'Approve'}</span>
                      </button>

                      <button
                        onClick={() => {
                          setWalletAlerts(prev => prev.map(a => a.id === alert.id ? { ...a, status: 'rejected' } : a));
                          addToast(isRtl ? 'تم رفض الطلب' : 'Request Rejected', isRtl ? 'تم رفض المعاملة وإبلاغ المستخدم.' : 'Rejected', 'error');
                        }}
                        className="px-3 py-1.5 bg-[#ffb4ab]/20 text-[#ffb4ab] border border-[#ffb4ab]/40 font-bold text-xs rounded-lg hover:bg-[#ffb4ab]/30 transition-all flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-sm">close</span>
                        <span>{isRtl ? 'رفض' : 'Reject'}</span>
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs text-[#c1c6d7] italic">{isRtl ? 'تم المعالجة' : 'Processed'}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: USERS & KYC APPROVAL */}
      {activeTab === 'users' && (
        <div className="bg-[#1b2026] border border-[#414755]/50 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-extrabold text-lg text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-[#adc6ff]">manage_accounts</span>
                <span>{isRtl ? 'قائمة حسابات المستثمرين والتحكم بالصلاحيات' : 'User Accounts & Verification Control'}</span>
              </h2>
              <p className="text-xs text-[#c1c6d7] mt-0.5">
                {isRtl ? 'عرض وتفعيل الحسابات، تجميد أو توثيق الهوية (KYC)، وتعديل خطط المستثمرين.' : 'Approve KYC, freeze/unfreeze accounts, or change privileges.'}
              </p>
            </div>

            <button
              onClick={() => {
                const newUser: ManagedUserAccount = {
                  id: `USR-${Math.floor(100 + Math.random() * 900)}`,
                  email: `trader.${Math.floor(100 + Math.random() * 900)}@mhtrade.io`,
                  name: 'المستثمر الجديد (MH VIP)',
                  balanceUsd: 10000.00,
                  investedUsd: 5000.00,
                  totalProfitUsd: 850.00,
                  kycStatus: 'verified',
                  isFrozen: false,
                  role: 'vip',
                  registeredAt: new Date().toISOString().split('T')[0],
                  activePlan: 'خطة النمو اليومي المتسارع'
                };
                setManagedUsers(prev => [newUser, ...prev]);
                addToast(isRtl ? 'تم إضافة حساب جديد' : 'New Account Created', `Created ${newUser.email}`);
              }}
              className="px-3.5 py-2 bg-[#005bc1] text-white text-xs font-bold rounded-xl shadow-md hover:bg-[#4b8eff] transition-all flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-base">person_add</span>
              <span>{isRtl ? 'إضافة مستثمر جديد' : 'Add New Account'}</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-right text-[#dee3eb]">
              <thead>
                <tr className="bg-[#12171e] text-[#c1c6d7] border-b border-[#414755]/50 font-bold">
                  <th className="p-3">{isRtl ? 'المستخدم' : 'User Info'}</th>
                  <th className="p-3">{isRtl ? 'الرصيد الكلي' : 'Balance ($)'}</th>
                  <th className="p-3">{isRtl ? 'المبلغ المستثمر' : 'Invested ($)'}</th>
                  <th className="p-3">{isRtl ? 'حالة التوثيق KYC' : 'KYC Status'}</th>
                  <th className="p-3">{isRtl ? 'حالة الحساب' : 'Account Status'}</th>
                  <th className="p-3">{isRtl ? 'الرتبة' : 'Role'}</th>
                  <th className="p-3 text-center">{isRtl ? 'إجراءات المالك' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#414755]/30">
                {managedUsers.map(user => (
                  <tr key={user.id} className="hover:bg-[#252a31]/50 transition-colors">
                    <td className="p-3">
                      <div className="font-bold text-white">{user.name}</div>
                      <div className="text-[11px] text-[#adc6ff] font-mono">{user.email}</div>
                    </td>
                    <td className="p-3 font-mono font-bold text-[#44e092]">${user.balanceUsd.toLocaleString('en-US')}</td>
                    <td className="p-3 font-mono font-bold text-[#adc6ff]">${user.investedUsd.toLocaleString('en-US')}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        user.kycStatus === 'verified' ? 'bg-[#44e092]/20 text-[#44e092]' :
                        user.kycStatus === 'pending' ? 'bg-amber-400/20 text-amber-300' : 'bg-red-400/20 text-red-400'
                      }`}>
                        {user.kycStatus.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        user.isFrozen ? 'bg-red-500/20 text-red-400' : 'bg-[#44e092]/20 text-[#44e092]'
                      }`}>
                        {user.isFrozen ? (isRtl ? 'مجمد ❄️' : 'Frozen') : (isRtl ? 'نشط ✅' : 'Active')}
                      </span>
                    </td>
                    <td className="p-3 font-bold text-xs uppercase text-[#ffb4ab]">
                      {user.role}
                    </td>
                    <td className="p-3">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => {
                            setManagedUsers(prev => prev.map(u => {
                              if (u.id === user.id) {
                                const nextKyc = u.kycStatus === 'verified' ? 'pending' : 'verified';
                                return { ...u, kycStatus: nextKyc };
                              }
                              return u;
                            }));
                            addToast(isRtl ? 'تم تغيير حالة التوثيق' : 'KYC Updated', `Updated KYC for ${user.email}`);
                          }}
                          className="p-1.5 bg-[#30353c] text-[#adc6ff] rounded-lg hover:bg-[#414755] transition-all"
                          title="Toggle KYC"
                        >
                          <span className="material-symbols-outlined text-sm">verified_user</span>
                        </button>

                        <button
                          onClick={() => {
                            setManagedUsers(prev => prev.map(u => {
                              if (u.id === user.id) {
                                return { ...u, isFrozen: !u.isFrozen };
                              }
                              return u;
                            }));
                            addToast(isRtl ? 'تم تغيير حالة التجميد' : 'Freeze Toggled', `${user.isFrozen ? 'Unfrozen' : 'Frozen'} ${user.email}`);
                          }}
                          className={`p-1.5 rounded-lg transition-all ${
                            user.isFrozen ? 'bg-[#44e092]/20 text-[#44e092]' : 'bg-[#ffb4ab]/20 text-[#ffb4ab]'
                          }`}
                          title="Freeze / Unfreeze"
                        >
                          <span className="material-symbols-outlined text-sm">
                            {user.isFrozen ? 'lock_open' : 'ac_unit'}
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: PROFIT PLANS */}
      {activeTab === 'plans' && (
        <div className="bg-[#1b2026] border border-[#414755]/50 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-[#414755]/40 pb-3">
            <div>
              <h2 className="font-extrabold text-lg text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-[#44e092]">analytics</span>
                <span>{isRtl ? 'تعديل خطط الأرباح ونسب العوائد الاستثمارية' : 'Investment Plans & Yield Percentages Management'}</span>
              </h2>
              <p className="text-xs text-[#c1c6d7] mt-0.5">
                {isRtl ? 'تحديد وتعديل العوائد الشهرية، أدنى وأقصى حد للإيداع لكل خطة.' : 'Set ROI yield rates, investment limits, and features per plan.'}
              </p>
            </div>

            <button
              onClick={() => {
                const newPlan: InvestmentPlan = {
                  id: `plan-${Date.now()}`,
                  name: 'MH Diamond Yield Master',
                  nameAr: 'خطة ماسة MH للتداول المتقدم',
                  tier: 'Diamond',
                  tierAr: 'الماسية',
                  minAmount: 50000,
                  maxAmount: 500000,
                  monthlyRoiMin: 18,
                  monthlyRoiMax: 25,
                  durationDays: 30,
                  riskLevel: 'low',
                  riskLevelAr: 'منخفضة والمضمونة',
                  isPopular: true,
                  features: ['Auto Profit compounding', 'VIP Priority Support', 'Direct Owner Line'],
                  featuresAr: ['تراكم الأرباح التلقائي', 'دعم VIP فوري من المالك', 'تقارير أسبوعية']
                };
                setPlans(prev => [...prev, newPlan]);
                addToast(isRtl ? 'تم إضافة خطة جديدة' : 'New Plan Created', 'Added Diamond Plan');
              }}
              className="px-3.5 py-2 bg-[#44e092] text-[#00210b] text-xs font-black rounded-xl shadow-md hover:brightness-110 transition-all flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-base">add_circle</span>
              <span>{isRtl ? 'إضافة خطة أرباح جديدة' : 'Add New Plan'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {plans.map(plan => (
              <div key={plan.id} className="p-4 bg-[#12171e] rounded-xl border border-[#414755]/50 space-y-3 relative">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold text-white">{isRtl ? plan.nameAr : plan.name}</span>
                  <span className="text-[10px] bg-[#44e092]/20 text-[#44e092] font-bold px-2 py-0.5 rounded-full">
                    {plan.monthlyRoiMin}% - {plan.monthlyRoiMax}% ROI
                  </span>
                </div>

                <div className="space-y-1 text-xs text-[#c1c6d7]">
                  <div className="flex justify-between">
                    <span>{isRtl ? 'الحد الأدنى:' : 'Min Deposit:'}</span>
                    <span className="font-mono text-white">${plan.minAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{isRtl ? 'الحد الأقصى:' : 'Max Deposit:'}</span>
                    <span className="font-mono text-white">${plan.maxAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{isRtl ? 'مدة الاستثمار:' : 'Duration:'}</span>
                    <span className="font-mono text-white">{plan.durationDays} {isRtl ? 'يوم' : 'Days'}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#414755]/40 flex items-center justify-between">
                  <button
                    onClick={() => {
                      setPlans(prev => prev.map(p => {
                        if (p.id === plan.id) {
                          return {
                            ...p,
                            monthlyRoiMin: p.monthlyRoiMin + 1,
                            monthlyRoiMax: p.monthlyRoiMax + 1
                          };
                        }
                        return p;
                      }));
                      addToast(isRtl ? 'تم رفع نسبة أرباح الخطة' : 'Yield Increased', `ROI increased for ${plan.name}`);
                    }}
                    className="px-2.5 py-1 bg-[#30353c] text-[#44e092] font-bold text-[11px] rounded-lg hover:bg-[#414755] transition-all flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-xs">trending_up</span>
                    <span>{isRtl ? 'زيادة نسبة الأرباح +1%' : 'Boost ROI +1%'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setPlans(prev => prev.filter(p => p.id !== plan.id));
                      addToast(isRtl ? 'تم حذف الخطة' : 'Plan Removed', 'Deleted plan', 'error');
                    }}
                    className="p-1 bg-red-500/10 text-red-400 rounded hover:bg-red-500/20"
                    title="Delete Plan"
                  >
                    <span className="material-symbols-outlined text-sm">delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: MARKETS CONTROL */}
      {activeTab === 'markets' && (
        <div className="bg-[#1b2026] border border-[#414755]/50 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-[#414755]/40 pb-3">
            <div>
              <h2 className="font-extrabold text-lg text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-amber-300">candlestick_chart</span>
                <span>{isRtl ? 'التحكم الفوري بأسعار وتغيرات الأسواق' : 'Live Market Price Control Hub'}</span>
              </h2>
              <p className="text-xs text-[#c1c6d7] mt-0.5">
                {isRtl ? 'يمكنك كمالك تحديد وتغيير سعر أي عملة أو سهم فورياً لجميع المتداولين.' : 'Override market asset live prices and 24h percentage swings directly.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {assets.map(asset => (
              <div key={asset.symbol} className="p-4 bg-[#12171e] rounded-xl border border-[#414755]/50 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#adc6ff]">{asset.icon}</span>
                    <span className="font-bold text-white text-sm">{asset.symbol}</span>
                  </div>
                  <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded ${
                    asset.change24h >= 0 ? 'bg-[#44e092]/20 text-[#44e092]' : 'bg-red-400/20 text-red-400'
                  }`}>
                    {asset.change24h >= 0 ? '+' : ''}{asset.change24h}%
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#c1c6d7]">{isRtl ? 'السعر المباشر ($):' : 'Current Price:'}</span>
                    <input
                      type="number"
                      step="0.01"
                      value={asset.price}
                      onChange={e => {
                        const newPrice = Number(e.target.value);
                        setAssets(prev => prev.map(a => a.symbol === asset.symbol ? { ...a, price: newPrice } : a));
                      }}
                      className="w-28 bg-[#1b2026] border border-[#414755] rounded px-2 py-1 text-xs text-white text-right font-mono focus:border-[#44e092]"
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#c1c6d7]">{isRtl ? 'تغير 24 ساعة (%):' : '24h Change (%):'}</span>
                    <input
                      type="number"
                      step="0.1"
                      value={asset.change24h}
                      onChange={e => {
                        const newChg = Number(e.target.value);
                        setAssets(prev => prev.map(a => a.symbol === asset.symbol ? { ...a, change24h: newChg } : a));
                      }}
                      className="w-28 bg-[#1b2026] border border-[#414755] rounded px-2 py-1 text-xs text-white text-right font-mono focus:border-[#44e092]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: DEPOSIT WALLETS */}
      {activeTab === 'wallets' && (
        <div className="bg-[#1b2026] border border-[#414755]/50 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-[#414755]/40 pb-3">
            <div>
              <h2 className="font-extrabold text-lg text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-cyan-300">account_balance_wallet</span>
                <span>{isRtl ? 'إعداد عناوين المحافظ الإلكترونية الخاصة بمالك الموقع' : 'Owner Receiving Deposit Wallet Configurations'}</span>
              </h2>
              <p className="text-xs text-[#c1c6d7] mt-0.5">
                {isRtl ? 'العناوين الظاهرة للعملاء عند إجراء أي عملية إيداع أموال.' : 'Wallets displayed to clients during direct cash/crypto deposit.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-[#c1c6d7] block font-medium">{isRtl ? 'عنوان عنوان USDT (TRC20):' : 'USDT TRC20 Address:'}</label>
              <input
                type="text"
                value={depositConfig.usdtTrc20}
                onChange={e => setDepositConfig({ ...depositConfig, usdtTrc20: e.target.value })}
                className="w-full bg-[#12171e] border border-[#414755] rounded-xl px-3 py-2 text-xs text-white font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-[#c1c6d7] block font-medium">{isRtl ? 'عنوان USDT (ERC20):' : 'USDT ERC20 Address:'}</label>
              <input
                type="text"
                value={depositConfig.usdtErc20}
                onChange={e => setDepositConfig({ ...depositConfig, usdtErc20: e.target.value })}
                className="w-full bg-[#12171e] border border-[#414755] rounded-xl px-3 py-2 text-xs text-white font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-[#c1c6d7] block font-medium">{isRtl ? 'عنوان Bitcoin (BTC):' : 'BTC Address:'}</label>
              <input
                type="text"
                value={depositConfig.btcAddress}
                onChange={e => setDepositConfig({ ...depositConfig, btcAddress: e.target.value })}
                className="w-full bg-[#12171e] border border-[#414755] rounded-xl px-3 py-2 text-xs text-white font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-[#c1c6d7] block font-medium">{isRtl ? 'اسم البنك المحول إليه:' : 'Bank Name:'}</label>
              <input
                type="text"
                value={depositConfig.bankName}
                onChange={e => setDepositConfig({ ...depositConfig, bankName: e.target.value })}
                className="w-full bg-[#12171e] border border-[#414755] rounded-xl px-3 py-2 text-xs text-white font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-[#c1c6d7] block font-medium">{isRtl ? 'رقم IBAN البنكي:' : 'Bank IBAN:'}</label>
              <input
                type="text"
                value={depositConfig.bankIban}
                onChange={e => setDepositConfig({ ...depositConfig, bankIban: e.target.value })}
                className="w-full bg-[#12171e] border border-[#414755] rounded-xl px-3 py-2 text-xs text-white font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-[#c1c6d7] block font-medium">{isRtl ? 'كود SWIFT البنكي:' : 'SWIFT Code:'}</label>
              <input
                type="text"
                value={depositConfig.bankSwift}
                onChange={e => setDepositConfig({ ...depositConfig, bankSwift: e.target.value })}
                className="w-full bg-[#12171e] border border-[#414755] rounded-xl px-3 py-2 text-xs text-white font-mono"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-[#414755]/40 flex justify-end">
            <button
              onClick={() => addToast(isRtl ? 'تم حفظ المحافظ بنجاح' : 'Wallets Saved', isRtl ? 'تم تحديث كافة عناوين الإيداع لجميع المستخدمين.' : 'Updated deposit wallet addresses.')}
              className="px-5 py-2.5 bg-[#44e092] text-[#00210b] font-black text-xs rounded-xl shadow-md hover:brightness-110 transition-all flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-base">save</span>
              <span>{isRtl ? 'حفظ كافة إعدادات المحافظ' : 'Save Deposit Wallet Settings'}</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 7: VERCEL AUTO-SYNC */}
      {activeTab === 'vercel' && (
        <div className="bg-[#1b2026] border border-purple-500/40 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-[#414755]/40 pb-3">
            <div>
              <h2 className="font-extrabold text-lg text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-purple-400">cloud_done</span>
                <span>{isRtl ? 'حالة استضافة Vercel والتحديث التلقائي للموقع' : 'Vercel Continuous Integration & Deployment Status'}</span>
              </h2>
              <p className="text-xs text-[#c1c6d7] mt-0.5">
                {isRtl ? 'الموقع متصل ومربوط مباشرة بـ Vercel ويتم تحديثه تلقائياً عند حفظ التغييرات.' : 'Live Vercel webhook integration and automatic build pipeline.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#12171e] p-4 rounded-xl border border-[#414755]/40 space-y-2">
              <span className="text-xs text-[#c1c6d7] block">{isRtl ? 'حالة الاستضافة الحالية' : 'Hosting Environment'}</span>
              <span className="text-sm font-extrabold text-[#44e092] flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#44e092] animate-pulse" />
                Vercel Production (Live)
              </span>
            </div>

            <div className="bg-[#12171e] p-4 rounded-xl border border-[#414755]/40 space-y-2">
              <span className="text-xs text-[#c1c6d7] block">{isRtl ? 'النطاق المرتبط' : 'Active Domain'}</span>
              <span className="text-sm font-mono font-bold text-white">mh-trade.vercel.app</span>
            </div>

            <div className="bg-[#12171e] p-4 rounded-xl border border-[#414755]/40 space-y-2">
              <span className="text-xs text-[#c1c6d7] block">{isRtl ? 'آخر مزامنة بناء' : 'Last Build Pipeline'}</span>
              <span className="text-sm font-mono font-bold text-[#adc6ff]">{lastDeployed} (Automated)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
