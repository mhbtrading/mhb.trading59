import React, { useState } from 'react';
import { Language, InvestmentPlan } from '../types';

interface InvestmentPlansViewProps {
  plans: InvestmentPlan[];
  lang: Language;
  onSelectPlan: (plan: InvestmentPlan) => void;
}

export const InvestmentPlansView: React.FC<InvestmentPlansViewProps> = ({
  plans,
  lang,
  onSelectPlan
}) => {
  const isRtl = lang === 'ar';
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [calcAmount, setCalcAmount] = useState<number>(2500);

  // Calculate estimated ROI for calculator
  const estimatedProfit = Math.round(calcAmount * 0.45);
  const totalPayout = calcAmount + estimatedProfit;

  return (
    <div className="w-full space-y-10 max-w-7xl mx-auto">
      {/* Header & Title Section */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 bg-[#4b8eff]/10 text-[#4b8eff] border border-[#4b8eff]/30 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
          <span className="material-symbols-outlined text-base">analytics</span>
          {isRtl ? 'استثمار ذكي موثوق' : 'Smart Verified Investments'}
        </div>

        <h1 className="text-3xl md:text-5xl font-black text-white">
          {isRtl ? 'خطط الاستثمار المالي المتقدمة' : 'Pro Investment Plans'}
        </h1>

        <p className="text-[#c1c6d7] text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          {isRtl
            ? 'اختر الخطة الاستثمارية الأنسب لأهدافك المالية. عائد استثمار تنافسي مع حماية معتمدة لرأس المال من الصندوق الضامن.'
            : 'Select the optimal investment strategy tailored to your growth goals. High yields powered by AI trading and asset backing.'}
        </p>

        {/* Billing Cycle Toggle */}
        <div className="pt-2 flex justify-center">
          <div className="bg-[#171c22] p-1.5 rounded-2xl border border-[#414755] inline-flex items-center gap-2">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-[#4b8eff] text-[#001a41] shadow-md'
                  : 'text-[#c1c6d7] hover:text-white'
              }`}
            >
              {isRtl ? 'عائد شهري' : 'Monthly Payout'}
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                billingCycle === 'yearly'
                  ? 'bg-[#4b8eff] text-[#001a41] shadow-md'
                  : 'text-[#c1c6d7] hover:text-white'
              }`}
            >
              <span>{isRtl ? 'تجميع سنوي' : 'Yearly Compound'}</span>
              <span className="bg-[#00a665] text-white px-1.5 py-0.5 rounded text-[9px] font-black">
                {isRtl ? '+20% بونص' : '+20% Bonus'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Trust Stats Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-4 rounded-xl border border-[#414755] text-center">
          <div className="text-[#8b90a0] text-xs font-medium mb-1">{isRtl ? 'إجمالي الأرباح الموزعة' : 'Total Profits Paid'}</div>
          <div className="text-xl md:text-2xl font-black font-data-tabular text-[#44e092]">$12,450,230</div>
        </div>

        <div className="glass-card p-4 rounded-xl border border-[#414755] text-center">
          <div className="text-[#8b90a0] text-xs font-medium mb-1">{isRtl ? 'المستثمرون النشطون' : 'Active Investors'}</div>
          <div className="text-xl md:text-2xl font-black font-data-tabular text-[#adc6ff]">45,200+</div>
        </div>

        <div className="glass-card p-4 rounded-xl border border-[#414755] text-center">
          <div className="text-[#8b90a0] text-xs font-medium mb-1">{isRtl ? 'معدل أمان الصندوق' : 'Security Rating'}</div>
          <div className="text-xl md:text-2xl font-black font-data-tabular text-white">99.9% SAFU</div>
        </div>

        <div className="glass-card p-4 rounded-xl border border-[#414755] text-center">
          <div className="text-[#8b90a0] text-xs font-medium mb-1">{isRtl ? 'متوسط العائد السنوي' : 'Avg. Annual Yield'}</div>
          <div className="text-xl md:text-2xl font-black font-data-tabular text-[#4b8eff]">24.5% ROI</div>
        </div>
      </div>

      {/* 3 Tier Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {plans.map((plan) => {
          const isPro = plan.isPopular;
          return (
            <div
              key={plan.id}
              className={`glass-card rounded-2xl p-6 md:p-8 flex flex-col justify-between relative transition-all duration-300 ${
                isPro
                  ? 'border-2 border-[#4b8eff] pro-glow bg-gradient-to-b from-[#1e2329] to-[#151a20]'
                  : 'border border-[#414755] hover:border-[#414755]/80'
              }`}
            >
              {isPro && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#005bc1] to-[#4b8eff] text-white px-4 py-1 rounded-full text-[11px] font-black uppercase tracking-wider shadow-lg">
                  {isRtl ? 'الخطة الأكثر اختياراً' : 'Most Popular Plan'}
                </div>
              )}

              <div>
                {/* Plan Header */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-black text-white">{isRtl ? plan.nameAr : plan.name}</h3>
                    <p className="text-xs text-[#8b90a0] font-medium">{isRtl ? plan.tierAr : plan.tier}</p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                    plan.riskLevel === 'low'
                      ? 'bg-[#00a665]/20 text-[#44e092]'
                      : plan.riskLevel === 'medium'
                      ? 'bg-[#4b8eff]/20 text-[#adc6ff]'
                      : 'bg-[#ffb4ab]/20 text-[#ffb4ab]'
                  }`}>
                    {isRtl ? `مخاطرة ${plan.riskLevelAr}` : `${plan.riskLevel.toUpperCase()} RISK`}
                  </span>
                </div>

                {/* Return Percentage Badge */}
                <div className="bg-[#171c22] p-4 rounded-xl border border-[#414755]/50 mb-6 text-center">
                  <div className="text-xs text-[#8b90a0] mb-1">{isRtl ? 'العائد الشهري المتوقع' : 'Target Monthly Return'}</div>
                  <div className="text-3xl font-black font-data-tabular text-[#44e092]">
                    {plan.monthlyRoiMin}% - {plan.monthlyRoiMax}%
                  </div>
                  <div className="text-[11px] text-[#c1c6d7] mt-1">
                    {isRtl ? `مدة الدورة: ${plan.durationDays} يوماً` : `Lock Duration: ${plan.durationDays} days`}
                  </div>
                </div>

                {/* Amount Limits */}
                <div className="flex justify-between text-xs font-data-tabular text-[#c1c6d7] pb-4 mb-6 border-b border-[#414755]/50">
                  <span>{isRtl ? 'الحد الأدنى:' : 'Min Invest:'} <strong className="text-white">${plan.minAmount.toLocaleString('en-US')}</strong></span>
                  <span>{isRtl ? 'الحد الأقصى:' : 'Max Invest:'} <strong className="text-white">${plan.maxAmount.toLocaleString('en-US')}</strong></span>
                </div>

                {/* Features List */}
                <div className="space-y-3 mb-8">
                  <div className="text-xs font-bold text-[#8b90a0] uppercase tracking-wider mb-2">
                    {isRtl ? 'مميزات الخطة:' : 'Included Features:'}
                  </div>
                  {(isRtl ? plan.featuresAr : plan.features).map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-[#dee3eb]">
                      <span className="material-symbols-outlined text-[#44e092] text-base shrink-0">check_circle</span>
                      <span className="leading-tight">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onSelectPlan(plan)}
                className={`w-full py-3.5 rounded-xl font-black text-xs flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md ${
                  isPro
                    ? 'bg-[#4b8eff] hover:brightness-110 text-[#001a41] shadow-[#4b8eff]/20'
                    : 'bg-[#30353c] hover:bg-[#353a40] text-white border border-[#414755]'
                }`}
              >
                <span>{isRtl ? 'استثمر الآن في هذه الخطة' : 'Invest in This Plan'}</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Interactive Profit Calculator Section */}
      <div className="glass-card p-6 md:p-8 rounded-2xl border border-[#414755] bg-gradient-to-br from-[#171c22] to-[#1b2026]">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2 text-xs font-bold text-[#4b8eff] uppercase tracking-wider mb-2">
            <span className="material-symbols-outlined text-base">calculate</span>
            {isRtl ? 'أداة تقدير العوائد' : 'Profit Estimator'}
          </div>

          <h2 className="text-2xl md:text-3xl font-black text-white mb-2">
            {isRtl ? 'حاسبة الأرباح الاستثمارية التقديرية' : 'Interactive Return Calculator'}
          </h2>

          <p className="text-xs text-[#c1c6d7] mb-8">
            {isRtl
              ? 'حرك مؤشر المبلغ لمعاينة الأرباح الشهري وإجمالي العوائد المتوقعة بناءً على المتوسط الأسبوعي.'
              : 'Drag the investment slider to estimate your monthly returns and payout breakdown.'}
          </p>

          <div className="space-y-6">
            {/* Slider */}
            <div>
              <div className="flex justify-between items-center text-sm font-bold text-white mb-2">
                <span>{isRtl ? 'مبلغ الاستثمار المحدد:' : 'Selected Investment Amount:'}</span>
                <span className="text-2xl font-black font-data-tabular text-[#4b8eff]">
                  ${calcAmount.toLocaleString('en-US')}
                </span>
              </div>
              <input
                type="range"
                min={100}
                max={10000}
                step={100}
                value={calcAmount}
                onChange={(e) => setCalcAmount(Number(e.target.value))}
                className="w-full h-3 bg-[#30353c] rounded-lg appearance-none cursor-pointer accent-[#4b8eff]"
              />
              <div className="flex justify-between text-[11px] text-[#8b90a0] font-data-tabular mt-1">
                <span>$100</span>
                <span>$5,000</span>
                <span>$10,000</span>
              </div>
            </div>

            {/* Calculations Breakdown Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#414755]/50">
              <div className="bg-[#0f1419] p-4 rounded-xl border border-[#2B3139]">
                <div className="text-xs text-[#8b90a0] mb-1">{isRtl ? 'المبلغ المستثمر' : 'Principal Amount'}</div>
                <div className="text-lg font-bold font-data-tabular text-white">${calcAmount.toLocaleString('en-US')}</div>
              </div>

              <div className="bg-[#0f1419] p-4 rounded-xl border border-[#2B3139]">
                <div className="text-xs text-[#8b90a0] mb-1">{isRtl ? 'الربح الشهري المتوقع' : 'Estimated Profit'}</div>
                <div className="text-lg font-bold font-data-tabular text-[#44e092]">+${estimatedProfit.toLocaleString('en-US')}</div>
              </div>

              <div className="bg-[#0f1419] p-4 rounded-xl border border-[#2B3139]">
                <div className="text-xs text-[#8b90a0] mb-1">{isRtl ? 'إجمالي المسترد المتوقع' : 'Total Payout'}</div>
                <div className="text-lg font-bold font-data-tabular text-[#adc6ff]">${totalPayout.toLocaleString('en-US')}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
