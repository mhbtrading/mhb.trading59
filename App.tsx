import React, { useState, useEffect } from 'react';
import { ActiveView, Language, UserPortfolio, MarketAsset, Transaction, InvestmentPlan, LiveSignalAlert, OrderBookItem, IncomingFund, WalletAlert, AuthUser } from './types';
import { initialPortfolio, marketAssets, investmentPlans as defaultPlans, initialTransactions, buyOrderBook, sellOrderBook, liveAlerts, initialIncomingFunds, initialWalletAlerts, initialManagedUsers, initialDepositAddressConfig } from './data/mockData';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { LandingView } from './components/LandingView';
import { DashboardView } from './components/DashboardView';
import { InvestmentPlansView } from './components/InvestmentPlansView';
import { TradingView } from './components/TradingView';
import { WalletView } from './components/WalletView';
import { IncomingFundsView } from './components/IncomingFundsView';
import { WalletControlView } from './components/WalletControlView';
import { OwnerPortalView } from './components/OwnerPortalView';
import { AuthModal } from './components/AuthModal';
import { DepositModal } from './components/DepositModal';
import { WithdrawModal } from './components/WithdrawModal';
import { InvestPlanModal } from './components/InvestPlanModal';
import { NotificationToast, ToastMessage } from './components/NotificationToast';

export function App() {
  const [currentView, setCurrentView] = useState<ActiveView>('dashboard');
  const [lang, setLang] = useState<Language>('ar');
  const [portfolio, setPortfolio] = useState<UserPortfolio>(initialPortfolio);
  const [assets, setAssets] = useState<MarketAsset[]>(marketAssets);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [selectedSymbol, setSelectedSymbol] = useState<string>('BTC/USD');
  const [alerts, setAlerts] = useState<LiveSignalAlert[]>(liveAlerts);

  // Incoming Funds & Wallet Controls
  const [incomingFunds, setIncomingFunds] = useState<IncomingFund[]>(initialIncomingFunds);
  const [walletAlerts, setWalletAlerts] = useState<WalletAlert[]>(initialWalletAlerts);

  // Owner Portal Managed State
  const [managedUsers, setManagedUsers] = useState(initialManagedUsers);
  const [depositConfig, setDepositConfig] = useState(initialDepositAddressConfig);
  const [investmentPlans, setInvestmentPlans] = useState<InvestmentPlan[]>(defaultPlans);

  // User Auth state (Email + OTP Verification code)
  const [currentUser, setCurrentUser] = useState<AuthUser | null>({
    email: 'mahmoudabdellah22321@gmail.com',
    isLoggedIn: true,
    name: 'Mahmoud Abdellah (Site Owner)',
    role: 'owner'
  });
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Modals state
  const [isDepositOpen, setIsDepositOpen] = useState(false);
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
  const [selectedPlanForModal, setSelectedPlanForModal] = useState<InvestmentPlan | null>(null);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (title: string, message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Synchronize document dir with lang
  useEffect(() => {
    const html = document.documentElement;
    if (lang === 'ar') {
      html.setAttribute('dir', 'rtl');
      html.setAttribute('lang', 'ar');
    } else {
      html.setAttribute('dir', 'ltr');
      html.setAttribute('lang', 'en');
    }
  }, [lang]);

  // Real-time price flicker simulator
  useEffect(() => {
    const interval = setInterval(() => {
      setAssets(prevAssets =>
        prevAssets.map(asset => {
          const deltaPct = (Math.random() - 0.48) * 0.003;
          const newPrice = Math.max(0.0001, asset.price * (1 + deltaPct));
          return {
            ...asset,
            price: Number(newPrice.toFixed(2))
          };
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Handlers for Deposit & Withdrawal Alerts
  const handleConfirmDeposit = (amount: number) => {
    setPortfolio(prev => ({
      ...prev,
      balanceUsd: prev.balanceUsd + amount
    }));

    const txId = `TX-DP-${Math.floor(1000 + Math.random() * 9000)}`;

    const newTx: Transaction = {
      id: txId,
      type: 'deposit',
      typeAr: 'إيداع نقدي فوري',
      typeEn: 'Instant Deposit',
      asset: 'USD',
      amount: `$${amount.toLocaleString('en-US')}`,
      valueUsd: amount,
      date: lang === 'ar' ? 'الآن' : 'Just now',
      status: 'completed',
      statusAr: 'مكتمل',
      statusEn: 'Completed'
    };

    setTransactions(prev => [newTx, ...prev]);

    // Track in incoming funds
    const newInc: IncomingFund = {
      id: `INC-${Math.floor(1000 + Math.random() * 9000)}`,
      txHash: `0x${Math.random().toString(16).substring(2, 10)}...${Math.random().toString(16).substring(2, 6)}`,
      sender: currentUser?.email || 'إيداع إلكتروني مباشر',
      email: currentUser?.email || 'mahmoudabdellah22321@gmail.com',
      method: 'Visa / Card',
      amountUsd: amount,
      confirmations: 3,
      maxConfirmations: 3,
      timestamp: lang === 'ar' ? 'الآن' : 'Just now',
      status: 'completed',
      statusAr: 'مكتمل ومؤكد',
      statusEn: 'Completed & Confirmed'
    };
    setIncomingFunds(prev => [newInc, ...prev]);

    // Push Wallet Control Alert
    const newAlert: WalletAlert = {
      id: `WALT-${Date.now()}`,
      type: 'deposit',
      titleAr: '💰 تنبيه إيداع وارد جديد!',
      titleEn: '💰 New Deposit Received Alert!',
      messageAr: `تم وصول إيداع جديد بقيمة $${amount.toLocaleString('en-US')} لحساب المحفظة الإلكترونية`,
      messageEn: `New deposit of $${amount.toLocaleString('en-US')} credited to electronic wallet`,
      amount: amount,
      userEmail: currentUser?.email || 'mahmoudabdellah22321@gmail.com',
      timestamp: lang === 'ar' ? 'الآن' : 'Just now',
      isRead: false,
      txId: txId,
      status: 'completed'
    };
    setWalletAlerts(prev => [newAlert, ...prev]);

    addToast(
      lang === 'ar' ? '🚨 تنبيه إيداع جديد للمحفظة' : '🚨 Wallet Deposit Alert Received',
      lang === 'ar' ? `تم تسجيل إيداع بقيمة $${amount.toLocaleString()} وإرسال تنبيه مباشر مالك المحفظة.` : `Deposit of $${amount.toLocaleString()} logged and alert sent to wallet control.`,
      'success'
    );
  };

  const handleConfirmWithdraw = (amount: number) => {
    setPortfolio(prev => ({
      ...prev,
      balanceUsd: prev.balanceUsd - amount
    }));

    const txId = `TX-WD-${Math.floor(1000 + Math.random() * 9000)}`;

    const newTx: Transaction = {
      id: txId,
      type: 'withdraw',
      typeAr: 'سحب أرباح',
      typeEn: 'Withdrawal',
      asset: 'USD',
      amount: `$${amount.toLocaleString('en-US')}`,
      valueUsd: amount,
      date: lang === 'ar' ? 'الآن' : 'Just now',
      status: 'completed',
      statusAr: 'مكتمل',
      statusEn: 'Completed'
    };

    setTransactions(prev => [newTx, ...prev]);

    // Push Wallet Withdrawal Alert to Admin Notification Center
    const newAlert: WalletAlert = {
      id: `WALT-${Date.now()}`,
      type: 'withdraw',
      titleAr: '🚨 تنبيه طلب سحب أرباح جديد!',
      titleEn: '🚨 New Withdrawal Request Alert!',
      messageAr: `تم تقديم طلب سحب بقيمة $${amount.toLocaleString('en-US')} من المحفظة الإلكترونية`,
      messageEn: `Withdrawal request of $${amount.toLocaleString('en-US')} submitted from wallet`,
      amount: amount,
      userEmail: currentUser?.email || 'mahmoudabdellah22321@gmail.com',
      timestamp: lang === 'ar' ? 'الآن' : 'Just now',
      isRead: false,
      txId: txId,
      status: 'pending'
    };
    setWalletAlerts(prev => [newAlert, ...prev]);

    addToast(
      lang === 'ar' ? '🔔 تنبيه سحب من المحفظة الإلكترونية' : '🔔 Electronic Wallet Withdrawal Notification',
      lang === 'ar' ? `تم إرسال إشعار السحب المباشر لمالك المحفظة بمبلغ $${amount.toLocaleString()}.` : `Withdrawal alert for $${amount.toLocaleString()} dispatched to wallet owner.`,
      'info'
    );
  };

  const handleConfirmInvest = (plan: InvestmentPlan, amount: number) => {
    setPortfolio(prev => ({
      ...prev,
      balanceUsd: prev.balanceUsd - amount,
      investedUsd: prev.investedUsd + amount,
      activePlan: lang === 'ar' ? plan.nameAr : plan.name
    }));

    const newTx: Transaction = {
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'buy',
      typeAr: `استثمار ${plan.nameAr}`,
      typeEn: `Invest ${plan.name}`,
      asset: plan.name,
      amount: `$${amount.toLocaleString('en-US')}`,
      valueUsd: amount,
      date: lang === 'ar' ? 'الآن' : 'Just now',
      status: 'completed',
      statusAr: 'مكتمل',
      statusEn: 'Completed'
    };

    setTransactions(prev => [newTx, ...prev]);
    addToast(
      lang === 'ar' ? 'تم الاشتراك في الخطة بنجاح' : 'Plan Activated',
      lang === 'ar' ? `تم تفعيل ${plan.nameAr} بمبلغ $${amount.toLocaleString()}.` : `${plan.name} activated with $${amount.toLocaleString()}.`
    );
  };

  const handleExecuteTrade = (type: 'buy' | 'sell', symbol: string, amount: number, price: number) => {
    const totalUsd = amount * price;

    const newTx: Transaction = {
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      type: type,
      typeAr: type === 'buy' ? 'تنفيذ أمر شراء' : 'تنفيذ أمر بيع',
      typeEn: type === 'buy' ? 'Buy Order' : 'Sell Order',
      asset: symbol,
      amount: `${amount} ${symbol.split('/')[0]}`,
      valueUsd: totalUsd,
      date: lang === 'ar' ? 'الآن' : 'Just now',
      status: 'completed',
      statusAr: 'مكتمل',
      statusEn: 'Completed'
    };

    setTransactions(prev => [newTx, ...prev]);

    addToast(
      lang === 'ar' ? 'تم تنفيذ الصفقة المباشرة' : 'Order Executed',
      lang === 'ar' 
        ? `تم ${type === 'buy' ? 'شراء' : 'بيع'} ${amount} من ${symbol} بسعر $${price.toLocaleString()}.`
        : `Successfully ${type} ${amount} ${symbol} at $${price.toLocaleString()}.`
    );
  };

  const handleOpenTradeAsset = (symbol: string) => {
    setSelectedSymbol(symbol);
    setCurrentView('trading');
  };

  // Alert Handlers
  const handleApproveAlert = (alertId: string) => {
    setWalletAlerts(prev => prev.map(a => a.id === alertId ? { ...a, status: 'approved', isRead: true } : a));
    addToast(
      lang === 'ar' ? 'تمت الموافقة والاعتماد' : 'Request Approved',
      lang === 'ar' ? 'تم اعتماد المعاملة وتحديث حالة المحفظة الإلكترونية.' : 'Transaction approved and wallet state updated.'
    );
  };

  const handleRejectAlert = (alertId: string) => {
    setWalletAlerts(prev => prev.map(a => a.id === alertId ? { ...a, status: 'rejected', isRead: true } : a));
    addToast(
      lang === 'ar' ? 'تم رفض الطلب' : 'Request Rejected',
      lang === 'ar' ? 'تم رفض طلب التحويل وإشعار المستخدم.' : 'Transfer request rejected.',
      'error'
    );
  };

  const handleMarkAlertRead = (alertId: string) => {
    setWalletAlerts(prev => prev.map(a => a.id === alertId ? { ...a, isRead: true } : a));
  };

  const handleClearAllAlerts = () => {
    setWalletAlerts([]);
    addToast(
      lang === 'ar' ? 'تم مسح التنبيهات' : 'Alerts Cleared',
      lang === 'ar' ? 'تم إخلاء القائمة بالكامل.' : 'All wallet alerts cleared.',
      'info'
    );
  };

  const handleTriggerSimulatedAlert = (type: 'deposit' | 'withdraw') => {
    const isDep = type === 'deposit';
    const randomAmt = Math.floor(500 + Math.random() * 4500);

    const alert: WalletAlert = {
      id: `WALT-SIM-${Date.now()}`,
      type: type,
      titleAr: isDep ? '💰 محاكاة تنبيه إيداع جديد!' : '🚨 محاكاة تنبيه طلب سحب!',
      titleEn: isDep ? '💰 Simulated Deposit Alert!' : '🚨 Simulated Withdrawal Alert!',
      messageAr: isDep
        ? `وصول حوالة إيداع جديدة بقيمة $${randomAmt.toLocaleString()} عبر USDT (TRC20)`
        : `تقديم طلب سحب أرباح بقيمة $${randomAmt.toLocaleString()} لحساب بنكي محلي`,
      messageEn: isDep
        ? `New incoming deposit of $${randomAmt.toLocaleString()} via USDT (TRC20)`
        : `Withdrawal payout request of $${randomAmt.toLocaleString()} to bank`,
      amount: randomAmt,
      userEmail: currentUser?.email || 'user.trader@gmail.com',
      timestamp: lang === 'ar' ? 'الآن' : 'Just now',
      isRead: false,
      txId: `SIM-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'pending'
    };

    setWalletAlerts(prev => [alert, ...prev]);

    addToast(
      isDep ? (lang === 'ar' ? '💰 إشعار إيداع إلكتروني وارد' : '💰 Incoming Electronic Deposit') : (lang === 'ar' ? '🚨 إشعار طلب سحب من المحفظة' : '🚨 Electronic Wallet Payout Request'),
      lang === 'ar' ? `تم استلام تنبيه مباشر لمبلغ $${randomAmt.toLocaleString()}.` : `Direct notification received for $${randomAmt.toLocaleString()}.`,
      isDep ? 'success' : 'info'
    );
  };

  const handleAddIncomingFund = (newFund: IncomingFund) => {
    setIncomingFunds(prev => [newFund, ...prev]);
    addToast(
      lang === 'ar' ? 'تم إضافة تتبع أموال جديدة' : 'Incoming Fund Logged',
      lang === 'ar' ? `جاري تتبع التحويل بمبلغ $${newFund.amountUsd.toLocaleString()} وتأكيدات الشبكة.` : `Tracking transfer of $${newFund.amountUsd.toLocaleString()} live.`
    );
  };

  const unreadWalletAlertsCount = walletAlerts.filter(a => !a.isRead).length;

  return (
    <div className="min-h-screen bg-[#0f1419] text-[#dee3eb] flex flex-col font-sans">
      {/* Top Main Navigation */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        lang={lang}
        setLang={setLang}
        portfolio={portfolio}
        onOpenDeposit={() => setIsDepositOpen(true)}
        onOpenWithdraw={() => setIsWithdrawOpen(true)}
        alerts={alerts}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        unreadWalletAlertsCount={unreadWalletAlertsCount}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex">
        {/* Desktop Sidebar (hidden on Landing view or small screens) */}
        {currentView !== 'landing' && (
          <Sidebar
            currentView={currentView}
            setCurrentView={setCurrentView}
            lang={lang}
            onOpenDeposit={() => setIsDepositOpen(true)}
          />
        )}

        {/* View Component Wrapper */}
        <main className={`flex-1 p-4 md:p-6 pb-24 md:pb-8 transition-all duration-200 ${
          currentView !== 'landing' ? (lang === 'ar' ? 'md:mr-[260px] lg:mr-[280px]' : 'md:ml-[260px] lg:ml-[280px]') : ''
        }`}>
          {currentView === 'landing' && (
            <LandingView
              setCurrentView={setCurrentView}
              lang={lang}
              assets={assets}
              onOpenDeposit={() => setIsDepositOpen(true)}
            />
          )}

          {currentView === 'dashboard' && (
            <DashboardView
              setCurrentView={setCurrentView}
              lang={lang}
              portfolio={portfolio}
              assets={assets}
              transactions={transactions}
              onOpenDeposit={() => setIsDepositOpen(true)}
              onOpenWithdraw={() => setIsWithdrawOpen(true)}
              onOpenTradeAsset={handleOpenTradeAsset}
            />
          )}

          {currentView === 'incoming_funds' && (
            <IncomingFundsView
              funds={incomingFunds}
              lang={lang}
              currentUser={currentUser}
              onOpenAuth={() => setIsAuthOpen(true)}
              onAddIncomingFund={handleAddIncomingFund}
            />
          )}

          {currentView === 'wallet_control' && (
            <WalletControlView
              alerts={walletAlerts}
              portfolio={portfolio}
              lang={lang}
              onApproveAlert={handleApproveAlert}
              onRejectAlert={handleRejectAlert}
              onMarkRead={handleMarkAlertRead}
              onClearAllAlerts={handleClearAllAlerts}
              onTriggerSimulatedAlert={handleTriggerSimulatedAlert}
            />
          )}

          {currentView === 'owner_portal' && (
            <OwnerPortalView
              lang={lang}
              portfolio={portfolio}
              setPortfolio={setPortfolio}
              walletAlerts={walletAlerts}
              setWalletAlerts={setWalletAlerts}
              incomingFunds={incomingFunds}
              setIncomingFunds={setIncomingFunds}
              managedUsers={managedUsers}
              setManagedUsers={setManagedUsers}
              depositConfig={depositConfig}
              setDepositConfig={setDepositConfig}
              plans={investmentPlans}
              setPlans={setInvestmentPlans}
              assets={assets}
              setAssets={setAssets}
              transactions={transactions}
              setTransactions={setTransactions}
              addToast={addToast}
            />
          )}

          {currentView === 'plans' && (
            <InvestmentPlansView
              plans={investmentPlans}
              lang={lang}
              onSelectPlan={(plan) => setSelectedPlanForModal(plan)}
            />
          )}

          {currentView === 'trading' && (
            <TradingView
              assets={assets}
              selectedSymbol={selectedSymbol}
              setSelectedSymbol={setSelectedSymbol}
              lang={lang}
              buyOrderBook={buyOrderBook}
              sellOrderBook={sellOrderBook}
              alerts={alerts}
              onExecuteTrade={handleExecuteTrade}
            />
          )}

          {currentView === 'wallet' && (
            <WalletView
              portfolio={portfolio}
              transactions={transactions}
              lang={lang}
              onOpenDeposit={() => setIsDepositOpen(true)}
              onOpenWithdraw={() => setIsWithdrawOpen(true)}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Bar */}
      <MobileNav
        currentView={currentView}
        setCurrentView={setCurrentView}
        lang={lang}
      />

      {/* Interactive Modals */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        lang={lang}
        currentUser={currentUser}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          addToast(
            lang === 'ar' ? 'تم تسجيل الدخول بنجاح' : 'Login Successful',
            lang === 'ar' ? `مرحباً بك ${user.email}. يمكنك الآن تتبع جميع أموالك والتحكم بمحفظتك.` : `Welcome ${user.email}. You can now track funds and control your wallet.`
          );
        }}
        onLogout={() => {
          setCurrentUser(null);
          addToast(
            lang === 'ar' ? 'تم تسجيل الخروج' : 'Logged Out',
            lang === 'ar' ? 'تم تسجيل الخروج بنجاح.' : 'Logged out successfully.',
            'info'
          );
        }}
      />

      <DepositModal
        isOpen={isDepositOpen}
        onClose={() => setIsDepositOpen(false)}
        lang={lang}
        onConfirmDeposit={handleConfirmDeposit}
      />

      <WithdrawModal
        isOpen={isWithdrawOpen}
        onClose={() => setIsWithdrawOpen(false)}
        lang={lang}
        portfolio={portfolio}
        onConfirmWithdraw={handleConfirmWithdraw}
      />

      <InvestPlanModal
        isOpen={!!selectedPlanForModal}
        onClose={() => setSelectedPlanForModal(null)}
        lang={lang}
        plan={selectedPlanForModal}
        portfolio={portfolio}
        onConfirmInvest={handleConfirmInvest}
      />

      {/* Toast Notification Stream */}
      <NotificationToast toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}

export default App;
