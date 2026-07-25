import React, { useState } from 'react';
import { Language, InvestmentPlan, UserPortfolio } from '../types';

interface InvestPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  plan: InvestmentPlan | null;
  portfolio: UserPortfolio;
  onConfirmInvest: (plan: InvestmentPlan, amount: number) => void;
}

export const InvestPlanModal: React.FC<InvestPlanModalProps> = ({
  isOpen,
  onClose,
  lang,
  plan,
  portfolio,
  onConfirmInvest
}) => {
  const isRtl = lang === 'ar';
  const [investAmount, setInvestAmount] = useState<number>(plan ? plan.minAmount : 1000);
  const [error, setError] = useState('');

  if (!isOpen || !plan) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (investAmount < plan.minAmount) {
      setError(isRtl ? `الحد الأدنى للاستثمار في هذه الخطة هو $${plan.minAmount}` : `Minimum investment amount for this plan is $${plan.minAmount}`);
      return;
    }
    if (investAmount > portfolio.balanceUsd) {
      setError(isRtl ? 'المبلغ المطلوب يتجاوز الرصيد المتاح بالمحفظة' : 'Investment amount exceeds available wallet balance');
      return;
    }

    onConfirmInvest(plan, investAmount);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="glass-panel w-full max-w-lg rounded-2xl border border-[#414755] p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 left-4 text-[#8b90a0] hover:text-white transition-colors"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        <div className="flex items-center gap-2 text-[#4b8eff] font-bold text-sm mb-1">
          <span className="material-symbols-outlined text-xl">analytics</span>
          {isRtl ? 'الاشتراك في خطة استثمارية' : 'Join Investment Plan'}
        </div>

        <h3 className="text-xl font-black text-white mb-2">
          {isRtl ? plan.nameAr : plan.name}
        </h3>

        <div className="bg-[#171c22] p-4 rounded-xl border border-[#414755]/50 space-y-2 mb-4 text-xs font-data-tabular">
          <div className="flex justify-between">
            <span className="text-[#8b90a0]">{isRtl ? 'العائد الشهري المستهدف:' : 'Target Monthly ROI:'}</span>
            <span className="text-[#44e092] font-bold">{plan.monthlyRoiMin}% - {plan.monthlyRoiMax}%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#8b90a0]">{isRtl ? 'مدة دورة الاستثمار:' : 'Lock Duration:'}</span>
            <span className="text-white font-bold">{plan.durationDays} {isRtl ? 'يوماً' : 'Days'}</span>
          </div>
          <div className="flex justify-between border-t border-[#414755]/40 pt-2">
            <span className="text-[#8b90a0]">{isRtl ? 'رصيد محفظتك المتاح:' : 'Available Wallet Balance:'}</span>
            <span className="text-[#adc6ff] font-bold">${portfolio.balanceUsd.toLocaleString('en-US')}</span>
          </div>
        </div>

        {error && (
          <div className="bg-[#93000a]/20 border border-[#93000a] text-[#ffb4ab] p-2.5 rounded-xl text-xs mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-[#8b90a0] mb-1 font-medium">
              {isRtl ? 'حدد المبلغ المراد استثماره (USD):' : 'Specify Amount to Invest (USD):'}
            </label>
            <input
              type="number"
              min={plan.minAmount}
              max={plan.maxAmount}
              value={investAmount}
              onChange={(e) => {
                setInvestAmount(Number(e.target.value));
                setError('');
              }}
              className="w-full bg-[#171c22] border border-[#414755] rounded-xl px-4 py-3 text-lg font-bold text-white font-data-tabular focus:outline-none focus:border-[#4b8eff]"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#4b8eff] hover:brightness-110 text-[#001a41] py-3.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all shadow-lg active:scale-95"
          >
            {isRtl ? 'تأكيد تفعيل الخطة الاستثمارية' : 'Activate Investment Plan'}
          </button>
        </form>
      </div>
    </div>
  );
};
