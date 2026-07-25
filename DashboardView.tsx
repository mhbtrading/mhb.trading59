import React, { useState } from 'react';
import { ActiveView, Language, UserPortfolio, MarketAsset, Transaction } from '../types';

interface DashboardViewProps {
  setCurrentView: (view: ActiveView) => void;
  lang: Language;
  portfolio: UserPortfolio;
  assets: MarketAsset[];
  transactions: Transaction[];
  onOpenDeposit: () => void;
  onOpenWithdraw: () => void;
  onOpenTradeAsset: (assetSymbol: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  setCurrentView,
  lang,
  portfolio,
  assets,
  transactions,
  onOpenDeposit,
  onOpenWithdraw,
  onOpenTradeAsset
}) => {
  const isRtl = lang === 'ar';
  const [chartTimeframe, setChartTimeframe] = useState<'1D' | '1W' | '1M' | '1Y'>('1D');
  const [hoveredDataIndex, setHoveredDataIndex] = useState<number | null>(null);

  // Mock chart data arrays per timeframe
  const chartPoints = {
    '1D': [
      { date: '12:00', val: 124190 },
      { date: '14:00', val: 124500 },
      { date: '16:00', val: 123900 },
      { date: '18:00', val: 124800 },
      { date: '20:00', val: 125100 },
      { date: '22:00', val: 125430 }
    ],
    '1W': [
      { date: 'Mon', val: 119000 },
      { date: 'Tue', val: 121000 },
      { date: 'Wed', val: 120500 },
      { date: 'Thu', val: 123000 },
      { date: 'Fri', val: 124200 },
      { date: 'Sat', val: 125430 }
    ],
    '1M': [
      { date: '1 Mar', val: 112000 },
      { date: '7 Mar', val: 115400 },
      { date: '14 Mar', val: 118520 },
      { date: '21 Mar', val: 121800 },
      { date: '28 Mar', val: 125430 }
    ],
    '1Y': [
      { date: 'Q1', val: 85000 },
      { date: 'Q2', val: 98000 },
      { date: 'Q3', val: 110000 },
      { date: 'Q4', val: 125430 }
    ]
  };

  const activePoints = chartPoints[chartTimeframe];

  return (
    <div className="w-full space-y-6">
      {/* Top Header Row: Balance Overview & Profit Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Total Balance Card */}
        <div className="lg:col-span-7 glass-card p-6 rounded-2xl border border-[#414755] flex flex-col justify-between relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="text-xs text-[#c1c6d7] font-medium block mb-1">
                {isRtl ? 'الرصيد الإجمالي المحقق' : 'Total Portfolio Balance'}
              </span>
              <div className="text-3xl md:text-4xl font-black font-data-tabular text-white tracking-tight">
                ${portfolio.balanceUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>
            </div>
            <div className="bg-[#00a665]/20 border border-[#00a665]/40 text-[#44e092] px-3 py-1 rounded-full text-xs font-bold font-data-tabular flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              +{portfolio.profit24hPercentage}%
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={onOpenDeposit}
              className="bg-[#4b8eff] hover:brightness-110 text-[#001a41] px-6 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 active:scale-95 transition-all shadow-md shadow-[#4b8eff]/20"
            >
              <span className="material-symbols-outlined text-base">add</span>
              <span>{isRtl ? 'إيداع سريع' : 'Quick Deposit'}</span>
            </button>

            <button
              onClick={onOpenWithdraw}
              className="bg-[#30353c] hover:bg-[#353a40] text-[#dee3eb] border border-[#414755] px-6 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-base">remove</span>
              <span>{isRtl ? 'سحب الأموال' : 'Withdraw Funds'}</span>
            </button>
          </div>
        </div>

        {/* 24h Profit Performance Card */}
        <div className="lg:col-span-5 glass-card p-6 rounded-2xl border border-[#414755] flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-[#c1c6d7] font-medium">
                {isRtl ? 'أداء الأرباح (24 ساعة)' : '24h Profit Performance'}
              </span>
              <span className="text-[10px] text-[#8b90a0]">
                {isRtl ? 'مقابل الأمس' : 'vs Yesterday'}
              </span>
            </div>
            <div className="text-2xl md:text-3xl font-black font-data-tabular text-[#44e092]">
              +${portfolio.profit24h.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
          </div>

          {/* Mini Bar Chart Graphic */}
          <div className="flex items-end gap-2 h-16 pt-4">
            {[40, 65, 50, 80, 60, 95, 100].map((height, i) => (
              <div key={i} className="flex-1 bg-[#171c22] rounded-t-sm h-full flex items-end">
                <div
                  style={{ height: `${height}%` }}
                  className="w-full bg-gradient-to-t from-[#00a665]/40 to-[#44e092] rounded-t-sm transition-all duration-300 hover:brightness-125"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Interactive Portfolio Performance Chart */}
      <div className="glass-card p-6 rounded-2xl border border-[#414755]">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-[#4b8eff]">show_chart</span>
              {isRtl ? 'أداء المحفظة الاستثمارية' : 'Portfolio Growth Curve'}
            </h3>
            <p className="text-xs text-[#c1c6d7]">
              {isRtl ? 'متابعة قيمة المحفظة التراكمية في الوقت الفعلي' : 'Real-time cumulative portfolio evaluation'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex bg-[#171c22] p-1 rounded-xl border border-[#414755]/60 text-xs">
              {(['1D', '1W', '1M', '1Y'] as const).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setChartTimeframe(tf)}
                  className={`px-3 py-1 rounded-lg font-bold transition-all ${
                    chartTimeframe === tf
                      ? 'bg-[#4b8eff] text-[#001a41]'
                      : 'text-[#c1c6d7] hover:text-white'
                  }`}
                >
                  {tf === '1D' && (isRtl ? '1 يوم' : '1D')}
                  {tf === '1W' && (isRtl ? '1 أسبوع' : '1W')}
                  {tf === '1M' && (isRtl ? '1 شهر' : '1M')}
                  {tf === '1Y' && (isRtl ? 'سنة' : '1Y')}
                </button>
              ))}
            </div>

            <button
              onClick={() => alert(isRtl ? 'نموذج الرسم البياني الكامل مفتوح' : 'Fullscreen chart active')}
              className="p-1.5 rounded-lg bg-[#252a31] hover:bg-[#30353c] text-[#c1c6d7] hover:text-white transition-colors"
              title={isRtl ? "عرض ملء الشاشة" : "Fullscreen"}
            >
              <span className="material-symbols-outlined text-base">fullscreen</span>
            </button>
          </div>
        </div>

        {/* SVG Area Chart */}
        <div className="relative h-64 w-full chart-grid rounded-xl p-4 bg-[#0a0f14]/80 border border-[#2B3139] overflow-hidden">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 500 150" preserveAspectRatio="none">
            <defs>
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4b8eff" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#4b8eff" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <path
              d="M 0,120 Q 100,110 200,90 T 400,40 T 500,20 L 500,150 L 0,150 Z"
              fill="url(#chartGradient)"
            />
            <path
              d="M 0,120 Q 100,110 200,90 T 400,40 T 500,20"
              fill="none"
              stroke="#4b8eff"
              strokeWidth="3"
            />
          </svg>

          {/* Interactive Tooltip Overlay */}
          <div className="absolute top-4 left-6 bg-[#1b2026]/90 backdrop-blur border border-[#4b8eff] px-3 py-1.5 rounded-lg text-xs font-data-tabular shadow-xl">
            <span className="text-[#8b90a0] block text-[10px]">14 Mar 2026</span>
            <span className="text-[#adc6ff] font-bold text-sm">$118,520.00</span>
          </div>
        </div>
      </div>

      {/* Grid Row: Market Assets Watch & Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Market Assets (سوق الأصول) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-card p-5 rounded-2xl border border-[#414755]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-white text-base">
                {isRtl ? 'سوق الأصول الرئيسية' : 'Key Market Assets'}
              </h3>
              <button 
                onClick={() => setCurrentView('trading')}
                className="text-xs text-[#4b8eff] hover:underline"
              >
                {isRtl ? 'عرض الكل' : 'View All'}
              </button>
            </div>

            <div className="space-y-3">
              {assets.slice(0, 3).map((asset) => (
                <div
                  key={asset.symbol}
                  onClick={() => onOpenTradeAsset(asset.symbol)}
                  className="bg-[#171c22] hover:bg-[#252a31] p-3.5 rounded-xl border border-[#414755]/50 flex items-center justify-between transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#4b8eff]/10 text-[#4b8eff] flex items-center justify-center font-bold">
                      <span className="material-symbols-outlined">{asset.icon}</span>
                    </div>
                    <div>
                      <div className="font-bold text-white text-sm group-hover:text-[#adc6ff] transition-colors">
                        {asset.symbol}
                      </div>
                      <div className="text-xs text-[#8b90a0]">
                        {isRtl ? asset.nameAr : asset.name}
                      </div>
                    </div>
                  </div>

                  <div className="text-right font-data-tabular">
                    <div className="font-bold text-white text-sm">
                      ${asset.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </div>
                    <div className={`text-xs font-bold ${asset.change24h >= 0 ? 'text-[#44e092]' : 'text-[#ffb4ab]'}`}>
                      {asset.change24h >= 0 ? '+' : ''}{asset.change24h}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Advisor Card (توصية المستشار الآلي) */}
          <div className="glass-card p-5 rounded-2xl border border-[#4b8eff]/40 bg-gradient-to-br from-[#1b2026] to-[#252a31]">
            <div className="flex items-center gap-2 text-xs font-bold text-[#4b8eff] mb-2 uppercase tracking-wider">
              <span className="material-symbols-outlined text-base animate-spin">smart_toy</span>
              {isRtl ? 'توصية المستشار الآلي' : 'AI Robo-Advisor Tip'}
            </div>
            <p className="text-sm text-[#dee3eb] leading-relaxed mb-3">
              {isRtl
                ? 'بناءً على ملفك الشخصي ومستوى المخاطرة المحدد، نوصي بزيادة استثماراتك في إيثيريوم تحسّباً لربح متوقع بنسبة 18.5%.'
                : 'Based on your risk profile, we recommend allocating +10% to Ethereum to optimize portfolio diversification.'}
            </p>
            <button
              onClick={() => setCurrentView('trading')}
              className="bg-[#4b8eff] text-[#001a41] px-4 py-2 rounded-lg text-xs font-bold active:scale-95 transition-transform"
            >
              {isRtl ? 'ابدأ التداول الآن' : 'Trade Recommended Pair'}
            </button>
          </div>
        </div>

        {/* Recent Transactions Table (آخر المعاملات) */}
        <div className="lg:col-span-7 glass-card p-5 rounded-2xl border border-[#414755]">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-white text-base">
              {isRtl ? 'آخر المعاملات المالية' : 'Recent Transactions'}
            </h3>
            <button
              onClick={() => setCurrentView('wallet')}
              className="text-xs text-[#4b8eff] hover:underline"
            >
              {isRtl ? 'عرض سجل المعاملات' : 'View Full History'}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="bg-[#171c22] text-[#8b90a0] font-semibold border-b border-[#414755]">
                <tr>
                  <th className="p-3">{isRtl ? 'العملة / الأصل' : 'Asset'}</th>
                  <th className="p-3">{isRtl ? 'النوع' : 'Type'}</th>
                  <th className="p-3">{isRtl ? 'المبلغ' : 'Amount'}</th>
                  <th className="p-3">{isRtl ? 'التاريخ' : 'Date'}</th>
                  <th className="p-3">{isRtl ? 'الحالة' : 'Status'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#414755]/40 font-data-tabular">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-[#252a31] transition-colors">
                    <td className="p-3 font-bold text-white flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#4b8eff]" />
                      {tx.asset}
                    </td>
                    <td className="p-3 text-[#c1c6d7]">
                      {isRtl ? tx.typeAr : tx.typeEn}
                    </td>
                    <td className="p-3 font-bold text-white">
                      {tx.amount}
                    </td>
                    <td className="p-3 text-[#8b90a0]">
                      {tx.date}
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#00a665]/20 text-[#44e092]">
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
    </div>
  );
};
