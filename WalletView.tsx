import React, { useState } from 'react';
import { Language, UserPortfolio, Transaction } from '../types';

interface WalletViewProps {
  portfolio: UserPortfolio;
  transactions: Transaction[];
  lang: Language;
  onOpenDeposit: () => void;
  onOpenWithdraw: () => void;
}

export const WalletView: React.FC<WalletViewProps> = ({
  portfolio,
  transactions,
  lang,
  onOpenDeposit,
  onOpenWithdraw
}) => {
  const isRtl = lang === 'ar';
  const [filterType, setFilterType] = useState<'all' | 'buy' | 'deposit' | 'sell'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTransactions = transactions.filter((tx) => {
    const matchesFilter = filterType === 'all' || tx.type === filterType;
    const matchesSearch = tx.asset.toLowerCase().includes(searchTerm.toLowerCase()) || tx.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="w-full space-y-6 max-w-7xl mx-auto">
      {/* Wallet Balance Hero Card */}
      <div className="glass-card p-6 md:p-8 rounded-2xl border border-[#414755] bg-gradient-to-r from-[#171c22] via-[#1e2329] to-[#171c22] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="text-xs text-[#c1c6d7] font-semibold block mb-1">
            {isRtl ? 'إجمالي الأصول المقيمة في المحفظة' : 'Total Wallet Portfolio Valuation'}
          </span>
          <div className="text-3xl md:text-5xl font-black font-data-tabular text-white tracking-tight mb-2">
            ${portfolio.balanceUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className="flex items-center gap-2 text-xs text-[#44e092] font-semibold">
            <span className="material-symbols-outlined text-sm">verified_user</span>
            <span>{isRtl ? 'حسابك مؤمّن بالكامل بحماية SAFU 100%' : '100% SAFU Insurance Protected'}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <button
            onClick={onOpenDeposit}
            className="flex-1 md:flex-none bg-[#4b8eff] hover:brightness-110 text-[#001a41] px-6 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md shadow-[#4b8eff]/20"
          >
            <span className="material-symbols-outlined text-lg">add_circle</span>
            <span>{isRtl ? 'إيداع رصيد' : 'Deposit Funds'}</span>
          </button>

          <button
            onClick={onOpenWithdraw}
            className="flex-1 md:flex-none bg-[#30353c] hover:bg-[#353a40] text-[#dee3eb] border border-[#414755] px-6 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-lg">output</span>
            <span>{isRtl ? 'سحب رصيد' : 'Withdraw Funds'}</span>
          </button>

          <button
            onClick={() => alert(isRtl ? 'جاري تحميل كشف الحساب التصديري بصيغة CSV...' : 'Downloading statement CSV...')}
            className="p-3 rounded-xl bg-[#252a31] hover:bg-[#30353c] border border-[#414755] text-[#c1c6d7] hover:text-white transition-colors"
            title={isRtl ? "تصدير كشف الحساب" : "Export Statement"}
          >
            <span className="material-symbols-outlined text-lg">download</span>
          </button>
        </div>
      </div>

      {/* Asset Allocation Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-card p-4 rounded-xl border border-[#414755]">
          <div className="text-xs text-[#8b90a0] mb-1">{isRtl ? 'العملات المشفرة (55%)' : 'Crypto Assets (55%)'}</div>
          <div className="text-xl font-bold font-data-tabular text-[#adc6ff]">
            ${(portfolio.balanceUsd * 0.55).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className="w-full bg-[#171c22] h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-[#4b8eff] h-full w-[55%]" />
          </div>
        </div>

        <div className="glass-card p-4 rounded-xl border border-[#414755]">
          <div className="text-xs text-[#8b90a0] mb-1">{isRtl ? 'الأسهم العالمية (25%)' : 'Global Stocks (25%)'}</div>
          <div className="text-xl font-bold font-data-tabular text-[#44e092]">
            ${(portfolio.balanceUsd * 0.25).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className="w-full bg-[#171c22] h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-[#44e092] h-full w-[25%]" />
          </div>
        </div>

        <div className="glass-card p-4 rounded-xl border border-[#414755]">
          <div className="text-xs text-[#8b90a0] mb-1">{isRtl ? 'الخطط الاستثمارية (15%)' : 'Staked Plans (15%)'}</div>
          <div className="text-xl font-bold font-data-tabular text-[#ffb4ab]">
            ${(portfolio.balanceUsd * 0.15).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className="w-full bg-[#171c22] h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-[#ffb4ab] h-full w-[15%]" />
          </div>
        </div>

        <div className="glass-card p-4 rounded-xl border border-[#414755]">
          <div className="text-xs text-[#8b90a0] mb-1">{isRtl ? 'النقد المتاح (5%)' : 'Available Cash (5%)'}</div>
          <div className="text-xl font-bold font-data-tabular text-white">
            ${(portfolio.balanceUsd * 0.05).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className="w-full bg-[#171c22] h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-white h-full w-[5%]" />
          </div>
        </div>
      </div>

      {/* Transaction History Section */}
      <div className="glass-card p-6 rounded-2xl border border-[#414755]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <h3 className="font-bold text-white text-lg flex items-center gap-2">
            <span className="material-symbols-outlined text-[#4b8eff]">receipt_long</span>
            {isRtl ? 'سجل العمليات المعاملات الكامل' : 'Transaction History Log'}
          </h3>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Filter Tabs */}
            <div className="flex bg-[#171c22] p-1 rounded-xl border border-[#414755]/60 text-xs">
              <button
                onClick={() => setFilterType('all')}
                className={`px-3 py-1 rounded-lg font-bold ${filterType === 'all' ? 'bg-[#4b8eff] text-[#001a41]' : 'text-[#c1c6d7]'}`}
              >
                {isRtl ? 'الكل' : 'All'}
              </button>
              <button
                onClick={() => setFilterType('deposit')}
                className={`px-3 py-1 rounded-lg font-bold ${filterType === 'deposit' ? 'bg-[#4b8eff] text-[#001a41]' : 'text-[#c1c6d7]'}`}
              >
                {isRtl ? 'إيداعات' : 'Deposits'}
              </button>
              <button
                onClick={() => setFilterType('buy')}
                className={`px-3 py-1 rounded-lg font-bold ${filterType === 'buy' ? 'bg-[#4b8eff] text-[#001a41]' : 'text-[#c1c6d7]'}`}
              >
                {isRtl ? 'شراء' : 'Buys'}
              </button>
              <button
                onClick={() => setFilterType('sell')}
                className={`px-3 py-1 rounded-lg font-bold ${filterType === 'sell' ? 'bg-[#4b8eff] text-[#001a41]' : 'text-[#c1c6d7]'}`}
              >
                {isRtl ? 'بيع' : 'Sells'}
              </button>
            </div>

            {/* Search Input */}
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={isRtl ? "تصفية حسب المعرف..." : "Filter by asset/ID..."}
              className="bg-[#171c22] border border-[#414755] text-xs text-white px-3 py-1.5 rounded-xl focus:outline-none focus:border-[#4b8eff]"
            />
          </div>
        </div>

        {/* Transactions Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-[#171c22] text-[#8b90a0] font-semibold border-b border-[#414755]">
              <tr>
                <th className="p-3">{isRtl ? 'معرف المعاملة' : 'Transaction ID'}</th>
                <th className="p-3">{isRtl ? 'نوع المعاملة' : 'Type'}</th>
                <th className="p-3">{isRtl ? 'الأصل / البيان' : 'Asset'}</th>
                <th className="p-3">{isRtl ? 'الكمية' : 'Amount'}</th>
                <th className="p-3">{isRtl ? 'القيمة (USD)' : 'Value (USD)'}</th>
                <th className="p-3">{isRtl ? 'التاريخ' : 'Date'}</th>
                <th className="p-3">{isRtl ? 'الحالة' : 'Status'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#414755]/40 font-data-tabular">
              {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-[#252a31] transition-colors">
                  <td className="p-3 text-[#adc6ff] font-bold">{tx.id}</td>
                  <td className="p-3 text-white font-medium">
                    {isRtl ? tx.typeAr : tx.typeEn}
                  </td>
                  <td className="p-3 text-white font-bold">{tx.asset}</td>
                  <td className="p-3 text-[#dee3eb]">{tx.amount}</td>
                  <td className="p-3 font-bold text-[#44e092]">
                    ${tx.valueUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="p-3 text-[#8b90a0]">{tx.date}</td>
                  <td className="p-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#00a665]/20 text-[#44e092]">
                      {isRtl ? tx.statusAr : tx.statusEn}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
