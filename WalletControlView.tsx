import React, { useState } from 'react';
import { Language, WalletAlert, UserPortfolio } from '../types';

interface WalletControlViewProps {
  alerts: WalletAlert[];
  portfolio: UserPortfolio;
  lang: Language;
  onApproveAlert: (alertId: string) => void;
  onRejectAlert: (alertId: string) => void;
  onMarkRead: (alertId: string) => void;
  onClearAllAlerts: () => void;
  onTriggerSimulatedAlert: (type: 'deposit' | 'withdraw') => void;
}

export const WalletControlView: React.FC<WalletControlViewProps> = ({
  alerts,
  portfolio,
  lang,
  onApproveAlert,
  onRejectAlert,
  onMarkRead,
  onClearAllAlerts,
  onTriggerSimulatedAlert
}) => {
  const isRtl = lang === 'ar';
  const [filter, setFilter] = useState<'all' | 'withdraw' | 'deposit' | 'unread'>('all');

  // Controls settings
  const [notifyDeposit, setNotifyDeposit] = useState(true);
  const [notifyWithdraw, setNotifyWithdraw] = useState(true);
  const [autoApproveDeposits, setAutoApproveDeposits] = useState(false);

  const filteredAlerts = alerts.filter(a => {
    if (filter === 'withdraw') return a.type === 'withdraw';
    if (filter === 'deposit') return a.type === 'deposit';
    if (filter === 'unread') return !a.isRead;
    return true;
  });

  const unreadCount = alerts.filter(a => !a.isRead).length;
  const pendingWithdrawalsCount = alerts.filter(a => a.type === 'withdraw' && a.status === 'pending').length;
  const totalPendingWithdrawalAmount = alerts
    .filter(a => a.type === 'withdraw' && a.status === 'pending')
    .reduce((sum, a) => sum + a.amount, 0);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-300">
      {/* Header Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#93000a]/30 text-[#ffb4ab]">
              <span className="material-symbols-outlined text-2xl">admin_panel_settings</span>
            </div>
            <h1 className="text-2xl font-bold text-[#dee3eb] tracking-tight">
              {isRtl ? 'التحكم بالمحفظة الإلكترونية وتنبيهات الإيداع والسحب' : 'Electronic Wallet Control & Notification Hub'}
            </h1>
          </div>
          <p className="text-xs text-[#8b90a0] mt-1">
            {isRtl
              ? 'مراقبة كافة عمليات الإيداع والسحب في المحفظة، استلام تنبيهات فورية، واعتماد أو رفض طلبات التحويل'
              : 'Monitor wallet deposits & withdrawals, receive instant notifications, and approve or reject transfers'}
          </p>
        </div>

        {/* Quick Simulation Trigger Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onTriggerSimulatedAlert('deposit')}
            className="bg-[#00a665]/20 hover:bg-[#00a665]/30 text-[#44e092] border border-[#00a665]/50 px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-base">add_circle</span>
            <span>{isRtl ? 'اختبار تنبيه إيداع' : 'Test Deposit Alert'}</span>
          </button>

          <button
            onClick={() => onTriggerSimulatedAlert('withdraw')}
            className="bg-[#93000a]/20 hover:bg-[#93000a]/30 text-[#ffb4ab] border border-[#93000a]/50 px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-base">output</span>
            <span>{isRtl ? 'اختبار تنبيه سحب' : 'Test Withdraw Alert'}</span>
          </button>
        </div>
      </div>

      {/* Wallet Controls & Toggles Bar */}
      <div className="bg-[#1b2026] p-5 rounded-2xl border border-[#414755]/50 shadow-md">
        <h3 className="text-xs font-bold text-[#adc6ff] uppercase tracking-wider mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-base">tune</span>
          <span>{isRtl ? 'إعدادات وقواعد التنبيهات المباشرة' : 'Notification & Live Alert Rules'}</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Toggle Deposit Notifications */}
          <div className="p-3.5 rounded-xl bg-[#171c22] border border-[#414755]/40 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#00a665] text-xl">move_to_inbox</span>
              <div>
                <div className="font-bold text-xs text-[#dee3eb]">
                  {isRtl ? 'تنبيهات الإيداع المباشر' : 'Deposit Notifications'}
                </div>
                <div className="text-[10px] text-[#8b90a0]">
                  {isRtl ? 'تنبيه فوري عند قيام أي مستخدم بتمويل المحفظة' : 'Instant alert when a deposit arrives'}
                </div>
              </div>
            </div>
            <button
              onClick={() => setNotifyDeposit(!notifyDeposit)}
              className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                notifyDeposit ? 'bg-[#44e092]' : 'bg-[#30353c]'
              }`}
            >
              <div className={`w-5 h-5 rounded-full bg-black transition-transform ${
                notifyDeposit ? (isRtl ? '-translate-x-5' : 'translate-x-5') : 'translate-x-0'
              }`} />
            </button>
          </div>

          {/* Toggle Withdrawal Notifications */}
          <div className="p-3.5 rounded-xl bg-[#171c22] border border-[#414755]/40 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#ffb4ab] text-xl">output</span>
              <div>
                <div className="font-bold text-xs text-[#dee3eb]">
                  {isRtl ? 'تنبيهات السحب المباشر' : 'Withdrawal Notifications'}
                </div>
                <div className="text-[10px] text-[#8b90a0]">
                  {isRtl ? 'إشعار عاجل عند تقديم طلب سحب أرباح' : 'Urgent alert on withdrawal submission'}
                </div>
              </div>
            </div>
            <button
              onClick={() => setNotifyWithdraw(!notifyWithdraw)}
              className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                notifyWithdraw ? 'bg-[#ffb4ab]' : 'bg-[#30353c]'
              }`}
            >
              <div className={`w-5 h-5 rounded-full bg-black transition-transform ${
                notifyWithdraw ? (isRtl ? '-translate-x-5' : 'translate-x-5') : 'translate-x-0'
              }`} />
            </button>
          </div>

          {/* Auto Approve switch */}
          <div className="p-3.5 rounded-xl bg-[#171c22] border border-[#414755]/40 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#4b8eff] text-xl">verified</span>
              <div>
                <div className="font-bold text-xs text-[#dee3eb]">
                  {isRtl ? 'الموافقة التلقائية للإيداعات' : 'Auto Approve Deposits'}
                </div>
                <div className="text-[10px] text-[#8b90a0]">
                  {isRtl ? 'اعتماد الإيداعات فور التأكد من الشبكة' : 'Auto credit deposits on network confirmation'}
                </div>
              </div>
            </div>
            <button
              onClick={() => setAutoApproveDeposits(!autoApproveDeposits)}
              className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                autoApproveDeposits ? 'bg-[#4b8eff]' : 'bg-[#30353c]'
              }`}
            >
              <div className={`w-5 h-5 rounded-full bg-black transition-transform ${
                autoApproveDeposits ? (isRtl ? '-translate-x-5' : 'translate-x-5') : 'translate-x-0'
              }`} />
            </button>
          </div>
        </div>
      </div>

      {/* Stat Summaries */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#1b2026] p-5 rounded-2xl border border-[#414755]/50 shadow-sm">
          <div className="text-xs font-medium text-[#c1c6d7] mb-1">
            {isRtl ? 'طلبات السحب المعلقة التي تتطلب موافقة' : 'Pending Withdrawals Awaiting Review'}
          </div>
          <div className="text-2xl font-bold font-data-tabular text-[#ffb4ab] flex items-center gap-2">
            <span>{pendingWithdrawalsCount}</span>
            <span className="text-xs text-[#8b90a0] font-normal">
              (${totalPendingWithdrawalAmount.toLocaleString()})
            </span>
          </div>
          <div className="text-[11px] text-[#ffb4ab] mt-2 flex items-center gap-1 font-semibold">
            <span className="material-symbols-outlined text-sm">warning</span>
            {isRtl ? 'يتطلب إجراء مباشر من مالك المحفظة' : 'Requires wallet admin decision'}
          </div>
        </div>

        <div className="bg-[#1b2026] p-5 rounded-2xl border border-[#414755]/50 shadow-sm">
          <div className="text-xs font-medium text-[#c1c6d7] mb-1">
            {isRtl ? 'التنبيهات غير المقروءة' : 'Unread Alerts'}
          </div>
          <div className="text-2xl font-bold font-data-tabular text-[#adc6ff]">
            {unreadCount}
          </div>
          <div className="text-[11px] text-[#adc6ff] mt-2 flex items-center gap-1 font-semibold">
            <span className="material-symbols-outlined text-sm">notifications_active</span>
            {isRtl ? 'إشعارات محفظة جديدة' : 'New wallet notifications'}
          </div>
        </div>

        <div className="bg-[#1b2026] p-5 rounded-2xl border border-[#414755]/50 shadow-sm">
          <div className="text-xs font-medium text-[#c1c6d7] mb-1">
            {isRtl ? 'إجمالي السيولة النقدية في المحفظة' : 'Total Electronic Wallet Balance'}
          </div>
          <div className="text-2xl font-bold font-data-tabular text-[#44e092]">
            ${portfolio.balanceUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className="text-[11px] text-[#44e092] mt-2 flex items-center gap-1 font-semibold">
            <span className="material-symbols-outlined text-sm">account_balance_wallet</span>
            {isRtl ? 'محفظة نشطة وجاهزة للتداول' : 'Active and functional wallet'}
          </div>
        </div>
      </div>

      {/* Live Notification Feed Section */}
      <div className="bg-[#1b2026] rounded-2xl border border-[#414755]/50 overflow-hidden shadow-xl">
        {/* Feed Toolbar Header */}
        <div className="p-4 border-b border-[#414755]/50 flex flex-wrap items-center justify-between gap-3 bg-[#171c22]/60">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#ffb4ab] text-xl">notifications_active</span>
            <h2 className="font-bold text-sm text-[#dee3eb]">
              {isRtl ? 'تغذية التنبيهات المباشرة للإيداع والسحب' : 'Live Deposit & Withdrawal Notification Feed'}
            </h2>
            {unreadCount > 0 && (
              <span className="bg-[#ffb4ab] text-[#001a41] text-[10px] font-bold px-2 py-0.5 rounded-full">
                {unreadCount} {isRtl ? 'جديد' : 'new'}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Filter Buttons */}
            <div className="flex items-center gap-1 bg-[#171c22] p-1 rounded-xl border border-[#414755]/50">
              <button
                onClick={() => setFilter('all')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                  filter === 'all' ? 'bg-[#30353c] text-[#adc6ff]' : 'text-[#8b90a0] hover:text-white'
                }`}
              >
                {isRtl ? 'الكل' : 'All'}
              </button>
              <button
                onClick={() => setFilter('withdraw')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                  filter === 'withdraw' ? 'bg-[#93000a]/40 text-[#ffb4ab]' : 'text-[#8b90a0] hover:text-white'
                }`}
              >
                {isRtl ? 'السحب' : 'Withdrawals'}
              </button>
              <button
                onClick={() => setFilter('deposit')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                  filter === 'deposit' ? 'bg-[#00a665]/40 text-[#44e092]' : 'text-[#8b90a0] hover:text-white'
                }`}
              >
                {isRtl ? 'الإيداع' : 'Deposits'}
              </button>
            </div>

            <button
              onClick={onClearAllAlerts}
              className="text-xs text-[#8b90a0] hover:text-white px-2 py-1 rounded-lg bg-[#252a31] hover:bg-[#30353c] transition-colors"
            >
              {isRtl ? 'مسح الكل' : 'Clear All'}
            </button>
          </div>
        </div>

        {/* Alerts List */}
        {filteredAlerts.length === 0 ? (
          <div className="p-12 text-center text-[#8b90a0]">
            <span className="material-symbols-outlined text-4xl mb-2 text-[#414755]">notifications_off</span>
            <p className="text-sm">{isRtl ? 'لا توجد تنبيهات حالياً في هذا القسم' : 'No notification alerts in this filter'}</p>
          </div>
        ) : (
          <div className="divide-y divide-[#414755]/30">
            {filteredAlerts.map((alert) => {
              const isWithdraw = alert.type === 'withdraw';
              const isPending = alert.status === 'pending';

              return (
                <div
                  key={alert.id}
                  className={`p-4 md:p-5 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                    !alert.isRead ? 'bg-[#005bc1]/10 border-l-4 border-l-[#4b8eff]' : 'hover:bg-[#252a31]/40'
                  }`}
                >
                  {/* Left Info */}
                  <div className="flex items-start gap-3.5">
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 font-bold ${
                      isWithdraw
                        ? 'bg-[#93000a]/30 text-[#ffb4ab] border border-[#93000a]'
                        : 'bg-[#00a665]/30 text-[#44e092] border border-[#00a665]'
                    }`}>
                      <span className="material-symbols-outlined text-2xl">
                        {isWithdraw ? 'output' : 'add_circle'}
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm text-[#dee3eb]">
                          {isRtl ? alert.titleAr : alert.titleEn}
                        </h4>
                        {!alert.isRead && (
                          <span className="w-2 h-2 rounded-full bg-[#4b8eff] animate-pulse" />
                        )}
                        <span className="text-[10px] font-mono text-[#8b90a0] bg-[#30353c] px-2 py-0.5 rounded">
                          {alert.txId}
                        </span>
                      </div>

                      <p className="text-xs text-[#c1c6d7] mt-1">
                        {isRtl ? alert.messageAr : alert.messageEn}
                      </p>

                      <div className="text-[11px] text-[#8b90a0] mt-2 flex items-center gap-3">
                        <span>{isRtl ? 'البريد:' : 'Email:'} <span className="text-[#adc6ff] font-mono">{alert.userEmail}</span></span>
                        <span>•</span>
                        <span>{alert.timestamp}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Action buttons */}
                  <div className="flex items-center justify-between md:flex-col md:items-end gap-2 shrink-0">
                    <div className={`text-lg font-bold font-data-tabular ${isWithdraw ? 'text-[#ffb4ab]' : 'text-[#44e092]'}`}>
                      {isWithdraw ? '-' : '+'}${alert.amount.toLocaleString()}
                    </div>

                    <div className="flex items-center gap-2">
                      {isPending ? (
                        <>
                          <button
                            onClick={() => onApproveAlert(alert.id)}
                            className="bg-[#00a665] hover:bg-[#00a665]/90 text-[#002110] font-bold px-3 py-1.5 rounded-lg text-xs shadow transition-all active:scale-95 flex items-center gap-1"
                          >
                            <span className="material-symbols-outlined text-sm">check</span>
                            <span>{isRtl ? 'موافقة واعتماد' : 'Approve'}</span>
                          </button>
                          <button
                            onClick={() => onRejectAlert(alert.id)}
                            className="bg-[#30353c] hover:bg-[#93000a] text-[#ffb4ab] font-bold px-3 py-1.5 rounded-lg text-xs border border-[#414755] transition-all active:scale-95 flex items-center gap-1"
                          >
                            <span className="material-symbols-outlined text-sm">close</span>
                            <span>{isRtl ? 'رفض' : 'Reject'}</span>
                          </button>
                        </>
                      ) : (
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${
                          alert.status === 'approved' || alert.status === 'completed'
                            ? 'bg-[#00a665]/20 text-[#44e092] border border-[#00a665]/40'
                            : 'bg-[#93000a]/20 text-[#ffb4ab] border border-[#93000a]/40'
                        }`}>
                          {alert.status === 'approved' || alert.status === 'completed'
                            ? (isRtl ? 'تم الاعتماد' : 'Approved')
                            : (isRtl ? 'مرفوض' : 'Rejected')}
                        </span>
                      )}

                      {!alert.isRead && (
                        <button
                          onClick={() => onMarkRead(alert.id)}
                          className="text-[11px] text-[#8b90a0] hover:text-white underline ml-1"
                        >
                          {isRtl ? 'تعليم كمقروء' : 'Mark Read'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
