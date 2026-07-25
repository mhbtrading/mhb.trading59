import React, { useState } from 'react';
import { Language, IncomingFund, AuthUser } from '../types';

interface IncomingFundsViewProps {
  funds: IncomingFund[];
  lang: Language;
  currentUser: AuthUser | null;
  onOpenAuth: () => void;
  onAddIncomingFund: (newFund: IncomingFund) => void;
}

export const IncomingFundsView: React.FC<IncomingFundsViewProps> = ({
  funds,
  lang,
  currentUser,
  onOpenAuth,
  onAddIncomingFund
}) => {
  const isRtl = lang === 'ar';
  const [filter, setFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form states for adding new fund entry
  const [newMethod, setNewMethod] = useState<'USDT (TRC20)' | 'USDT (ERC20)' | 'Bitcoin (BTC)' | 'Bank Wire' | 'Visa / Card' | 'Apple Pay'>('USDT (TRC20)');
  const [newAmount, setNewAmount] = useState<string>('1000');
  const [newTxHash, setNewTxHash] = useState<string>('');
  const [newSender, setNewSender] = useState<string>('');

  const filteredFunds = funds.filter(fund => {
    const matchesFilter = filter === 'all' || 
      (filter === 'completed' && fund.status === 'completed') ||
      (filter === 'processing' && fund.status === 'processing') ||
      (filter === 'usdt' && fund.method.includes('USDT')) ||
      (filter === 'bank' && fund.method.includes('Bank'));

    const query = searchQuery.toLowerCase();
    const matchesSearch = !query || 
      fund.id.toLowerCase().includes(query) ||
      fund.txHash.toLowerCase().includes(query) ||
      fund.sender.toLowerCase().includes(query) ||
      fund.email.toLowerCase().includes(query) ||
      fund.amountUsd.toString().includes(query);

    return matchesFilter && matchesSearch;
  });

  const totalIncomingUsd = funds.reduce((acc, f) => acc + f.amountUsd, 0);
  const processingCount = funds.filter(f => f.status === 'processing').length;
  const completedCount = funds.filter(f => f.status === 'completed').length;

  const handleCopyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
    alert(isRtl ? 'تم نسخ المعرف / هاش التحويل إلى الحافظة' : 'TX Hash copied to clipboard');
  };

  const handleCreateFund = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(newAmount) || 0;
    if (amt <= 0) return;

    const created: IncomingFund = {
      id: `INC-${Math.floor(1000 + Math.random() * 9000)}`,
      txHash: newTxHash || `0x${Math.random().toString(16).substring(2, 10)}...${Math.random().toString(16).substring(2, 6)}`,
      sender: newSender || (currentUser?.email ? currentUser.email : 'تحويل خارجي مجهول'),
      email: currentUser?.email || 'mahmoudabdellah22321@gmail.com',
      method: newMethod,
      amountUsd: amt,
      confirmations: 1,
      maxConfirmations: 3,
      timestamp: isRtl ? 'الآن' : 'Just now',
      status: 'processing',
      statusAr: 'جاري التأكيد (1/3)',
      statusEn: 'Processing (1/3)'
    };

    onAddIncomingFund(created);
    setIsAddModalOpen(false);
    setNewAmount('1000');
    setNewTxHash('');
    setNewSender('');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-300">
      {/* Auth Banner Prompt if User Not Logged In */}
      {!currentUser?.isLoggedIn && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-[#002f6c] to-[#1b2026] border border-[#4b8eff]/50 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#4b8eff] text-[#001a41] flex items-center justify-center shrink-0 font-bold shadow-lg shadow-[#4b8eff]/30">
              <span className="material-symbols-outlined text-2xl">security</span>
            </div>
            <div>
              <h3 className="font-bold text-base text-[#dee3eb]">
                {isRtl ? 'تسجيل الدخول لتتبع أموالك الواردة المخصصة' : 'Login to Track Personalized Incoming Funds'}
              </h3>
              <p className="text-xs text-[#c1c6d7] mt-0.5">
                {isRtl
                  ? 'سجل دخولك بواسطة البريد الإلكتروني ورمز التحقق (OTP) للوصول لكافة تحويلاتك الواردة والتنبيهات المباشرة.'
                  : 'Log in with your email and verification code (OTP) to view all incoming transfers and live alerts.'}
              </p>
            </div>
          </div>
          <button
            onClick={onOpenAuth}
            className="bg-[#4b8eff] hover:bg-[#4b8eff]/90 text-[#001a41] font-bold px-5 py-2.5 rounded-xl text-xs shadow-md active:scale-95 transition-all shrink-0 flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-lg">mark_email_read</span>
            <span>{isRtl ? 'تسجيل الدخول بالبريد الإلكتروني' : 'Login via Email & Code'}</span>
          </button>
        </div>
      )}

      {/* Header & Main Stats Overview */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#005bc1]/30 text-[#4b8eff]">
              <span className="material-symbols-outlined text-2xl">move_to_inbox</span>
            </div>
            <h1 className="text-2xl font-bold text-[#dee3eb] tracking-tight">
              {isRtl ? 'تتبع الأموال الواردة' : 'Incoming Funds Tracker'}
            </h1>
          </div>
          <p className="text-xs text-[#8b90a0] mt-1">
            {isRtl
              ? 'مراقبة وتتبع جميع الحوالات، الإيداعات، وتأكيدات شبكة البلوكشين المباشرة'
              : 'Monitor & track all incoming wires, deposits, and blockchain network confirmations'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-[#4b8eff] hover:bg-[#4b8eff]/90 text-[#001a41] font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-[#4b8eff]/20 transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-lg">add_location_alt</span>
            <span>{isRtl ? 'تتبع تحويل وارد جديد' : 'Track New Incoming Fund'}</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#1b2026] p-5 rounded-2xl border border-[#414755]/50 shadow-sm relative overflow-hidden">
          <div className="text-xs font-medium text-[#c1c6d7] mb-1">
            {isRtl ? 'إجمالي الأموال الواردة المتتبعة' : 'Total Tracked Incoming Funds'}
          </div>
          <div className="text-2xl font-bold font-data-tabular text-[#adc6ff]">
            ${totalIncomingUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className="text-[11px] text-[#44e092] mt-2 flex items-center gap-1 font-semibold">
            <span className="material-symbols-outlined text-sm">verified</span>
            {funds.length} {isRtl ? 'حوالة مسجلة في النظام' : 'transfers logged in system'}
          </div>
        </div>

        <div className="bg-[#1b2026] p-5 rounded-2xl border border-[#414755]/50 shadow-sm relative overflow-hidden">
          <div className="text-xs font-medium text-[#c1c6d7] mb-1">
            {isRtl ? 'حوالات جاري التدقيق والتأكيد' : 'Transfers Processing Network'}
          </div>
          <div className="text-2xl font-bold font-data-tabular text-[#ffd789] flex items-center gap-2">
            <span>{processingCount}</span>
            <span className="text-xs font-normal text-[#8b90a0]">
              {isRtl ? 'حوالات نشطة' : 'active transfers'}
            </span>
          </div>
          <div className="text-[11px] text-[#ffd789] mt-2 flex items-center gap-1 font-semibold">
            <span className="material-symbols-outlined text-sm animate-spin">sync</span>
            {isRtl ? 'تأكيدات الشبكة جارية الآن' : 'Network confirmations in progress'}
          </div>
        </div>

        <div className="bg-[#1b2026] p-5 rounded-2xl border border-[#414755]/50 shadow-sm relative overflow-hidden">
          <div className="text-xs font-medium text-[#c1c6d7] mb-1">
            {isRtl ? 'حوالات مكتملة ومؤكدة بالكامل' : 'Fully Confirmed Transfers'}
          </div>
          <div className="text-2xl font-bold font-data-tabular text-[#44e092]">
            {completedCount}
          </div>
          <div className="text-[11px] text-[#44e092] mt-2 flex items-center gap-1 font-semibold">
            <span className="material-symbols-outlined text-sm">check_circle</span>
            {isRtl ? 'تم إضافة الأرباح إلى المحفظة' : 'Funds credited to wallet'}
          </div>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-[#1b2026] p-4 rounded-2xl border border-[#414755]/50 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[#8b90a0] text-lg pointer-events-none">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isRtl ? "ابحث برقم المعرف INC، الهاش، البريد..." : "Search TX Hash, ID, email..."}
            className="w-full bg-[#171c22] border border-[#414755]/70 text-xs text-[#dee3eb] pr-9 pl-3 py-2.5 rounded-xl focus:outline-none focus:border-[#4b8eff] transition-colors"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          {[
            { id: 'all', labelAr: 'الكل', labelEn: 'All' },
            { id: 'processing', labelAr: 'جاري التأكيد', labelEn: 'Processing' },
            { id: 'completed', labelAr: 'مكتمل', labelEn: 'Completed' },
            { id: 'usdt', labelAr: 'USDT', labelEn: 'USDT' },
            { id: 'bank', labelAr: 'تحويل بنكي', labelEn: 'Bank Wire' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                filter === tab.id
                  ? 'bg-[#30353c] text-[#adc6ff] border border-[#4b8eff]'
                  : 'text-[#8b90a0] hover:text-[#dee3eb] hover:bg-[#252a31]'
              }`}
            >
              {isRtl ? tab.labelAr : tab.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Incoming Funds Master List */}
      <div className="bg-[#1b2026] rounded-2xl border border-[#414755]/50 overflow-hidden shadow-xl">
        <div className="p-4 border-b border-[#414755]/50 flex justify-between items-center bg-[#171c22]/50">
          <h2 className="font-bold text-sm text-[#dee3eb] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#4b8eff] text-lg">list_alt</span>
            <span>{isRtl ? 'سجل الحوالات والأموال الواردة المباشر' : 'Live Incoming Funds Activity Ledger'}</span>
          </h2>
          <span className="text-xs text-[#8b90a0]">
            {filteredFunds.length} {isRtl ? 'نتيجة' : 'results'}
          </span>
        </div>

        {filteredFunds.length === 0 ? (
          <div className="p-12 text-center text-[#8b90a0]">
            <span className="material-symbols-outlined text-4xl mb-2 text-[#414755]">inbox</span>
            <p className="text-sm">{isRtl ? 'لا توجد أموال واردة مطابقة لشروط البحث' : 'No incoming funds found matching query'}</p>
          </div>
        ) : (
          <div className="divide-y divide-[#414755]/40">
            {filteredFunds.map((fund) => {
              const isDone = fund.status === 'completed';
              const pct = (fund.confirmations / fund.maxConfirmations) * 100;

              return (
                <div key={fund.id} className="p-4 md:p-5 hover:bg-[#252a31]/50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
                  {/* Left: Icon & Method Info */}
                  <div className="flex items-start gap-3.5">
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 font-bold shadow-md ${
                      fund.method.includes('USDT')
                        ? 'bg-[#00a665]/20 text-[#44e092] border border-[#00a665]/40'
                        : fund.method.includes('Bitcoin')
                        ? 'bg-[#ff9500]/20 text-[#ffb84d] border border-[#ff9500]/40'
                        : 'bg-[#005bc1]/20 text-[#adc6ff] border border-[#005bc1]/40'
                    }`}>
                      <span className="material-symbols-outlined text-2xl">
                        {fund.method.includes('USDT')
                          ? 'currency_exchange'
                          : fund.method.includes('Bitcoin')
                          ? 'currency_bitcoin'
                          : fund.method.includes('Bank')
                          ? 'account_balance'
                          : 'credit_card'}
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-[#dee3eb]">{fund.method}</span>
                        <span className="font-mono text-[11px] text-[#adc6ff] bg-[#30353c] px-2 py-0.5 rounded-md font-medium">
                          {fund.id}
                        </span>
                      </div>

                      <div className="text-xs text-[#c1c6d7] mt-1 flex flex-wrap items-center gap-2">
                        <span>{isRtl ? 'المُرسِل:' : 'Sender:'} {fund.sender}</span>
                        <span>•</span>
                        <span className="text-[#8b90a0]">{fund.timestamp}</span>
                      </div>

                      <div className="mt-2 flex items-center gap-2 text-[11px]">
                        <span className="text-[#8b90a0]">{isRtl ? 'معرف المعاملة / Hash:' : 'TX Hash:'}</span>
                        <span className="font-mono text-[#adc6ff] bg-[#171c22] px-2 py-0.5 rounded border border-[#414755]/50 max-w-[180px] sm:max-w-xs truncate">
                          {fund.txHash}
                        </span>
                        <button
                          onClick={() => handleCopyHash(fund.txHash)}
                          className="text-[#8b90a0] hover:text-white transition-colors"
                          title={isRtl ? 'نسخ الهاش' : 'Copy Hash'}
                        >
                          <span className="material-symbols-outlined text-sm">content_copy</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Center: Blockchain Confirmation Progress Bar */}
                  <div className="w-full md:w-56 bg-[#171c22] p-3 rounded-xl border border-[#414755]/40">
                    <div className="flex justify-between items-center text-[11px] mb-1.5 font-bold">
                      <span className="text-[#c1c6d7]">
                        {isRtl ? 'تأكيدات الشبكة' : 'Network Confirmations'}
                      </span>
                      <span className={isDone ? 'text-[#44e092]' : 'text-[#ffd789]'}>
                        {fund.confirmations}/{fund.maxConfirmations}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-[#30353c] rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 rounded-full ${
                          isDone ? 'bg-[#44e092]' : 'bg-gradient-to-r from-[#ff9500] to-[#ffd789] animate-pulse'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="text-[10px] text-[#8b90a0] mt-1 flex justify-between">
                      <span>{isDone ? (isRtl ? 'مؤكد 100%' : '100% Confirmed') : (isRtl ? 'جاري الفحص...' : 'Verifying...')}</span>
                      <span className="font-mono text-[#c1c6d7]">{fund.email}</span>
                    </div>
                  </div>

                  {/* Right: Amount & Status Badge */}
                  <div className="flex items-center justify-between md:flex-col md:items-end gap-1 shrink-0">
                    <div className="text-right">
                      <div className="text-lg font-bold font-data-tabular text-[#44e092]">
                        +${fund.amountUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </div>
                      {fund.cryptoAmount && (
                        <div className="text-xs font-mono text-[#adc6ff]">
                          {fund.cryptoAmount}
                        </div>
                      )}
                    </div>

                    <span className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 ${
                      isDone
                        ? 'bg-[#00a665]/20 text-[#44e092] border border-[#00a665]/40'
                        : 'bg-[#ff9500]/20 text-[#ffd789] border border-[#ff9500]/40'
                    }`}>
                      <span className={`w-2 h-2 rounded-full ${isDone ? 'bg-[#44e092]' : 'bg-[#ffd789] animate-ping'}`} />
                      {isRtl ? fund.statusAr : fund.statusEn}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal: Add New Tracked Incoming Fund */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-lg bg-[#1b2026] border border-[#414755] rounded-3xl p-6 shadow-2xl relative">
            <div className="flex justify-between items-center pb-3 mb-4 border-b border-[#414755]/50">
              <h3 className="font-bold text-base text-[#dee3eb] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#4b8eff]">add_location_alt</span>
                <span>{isRtl ? 'إضافة طلب تتبع تحويل وارد جديد' : 'Track New Incoming Fund'}</span>
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#252a31] text-[#8b90a0] hover:text-white flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>

            <form onSubmit={handleCreateFund} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#c1c6d7] mb-1">
                  {isRtl ? 'طريقة التحويل / وسيلة الإيداع' : 'Deposit / Transfer Method'}
                </label>
                <select
                  value={newMethod}
                  onChange={(e: any) => setNewMethod(e.target.value)}
                  className="w-full bg-[#171c22] border border-[#414755] text-sm text-[#dee3eb] p-3 rounded-xl focus:outline-none focus:border-[#4b8eff]"
                >
                  <option value="USDT (TRC20)">USDT (TRC20 - Tron Network)</option>
                  <option value="USDT (ERC20)">USDT (ERC20 - Ethereum Network)</option>
                  <option value="Bitcoin (BTC)">Bitcoin (BTC Network)</option>
                  <option value="Bank Wire">تحويل بنكي مباشر (Bank Swift)</option>
                  <option value="Visa / Card">بطاقة إلكترونية (Visa / MasterCard)</option>
                  <option value="Apple Pay">Apple Pay</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#c1c6d7] mb-1">
                  {isRtl ? 'المبلغ الإجمالي بالدولار ($USD)' : 'Total Amount ($USD)'}
                </label>
                <input
                  type="number"
                  value={newAmount}
                  onChange={(e) => setNewAmount(e.target.value)}
                  required
                  min="1"
                  className="w-full bg-[#171c22] border border-[#414755] text-sm font-bold text-[#adc6ff] p-3 rounded-xl focus:outline-none focus:border-[#4b8eff]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#c1c6d7] mb-1">
                  {isRtl ? 'اسم المرسل / رقم الحساب البنكي' : 'Sender Name / Account'}
                </label>
                <input
                  type="text"
                  value={newSender}
                  onChange={(e) => setNewSender(e.target.value)}
                  placeholder={isRtl ? "مثال: محمود عبد الله / محفظة TRC20" : "e.g. Mahmoud Abdellah / TRX Wallet"}
                  className="w-full bg-[#171c22] border border-[#414755] text-sm text-[#dee3eb] p-3 rounded-xl focus:outline-none focus:border-[#4b8eff]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#c1c6d7] mb-1">
                  {isRtl ? 'معرف المعاملة (TX Hash / Reference ID)' : 'TX Hash / Reference ID (Optional)'}
                </label>
                <input
                  type="text"
                  value={newTxHash}
                  onChange={(e) => setNewTxHash(e.target.value)}
                  placeholder="0x..."
                  className="w-full bg-[#171c22] border border-[#414755] text-sm font-mono text-[#dee3eb] p-3 rounded-xl focus:outline-none focus:border-[#4b8eff]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#4b8eff] hover:bg-[#4b8eff]/90 text-[#001a41] py-3 rounded-xl font-bold text-sm shadow-lg active:scale-95 transition-all mt-2"
              >
                {isRtl ? 'بدء تتبع التحويل الآن' : 'Start Tracking Fund Now'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
