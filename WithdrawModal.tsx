import React, { useState } from 'react';
import { Language, UserPortfolio } from '../types';

interface WithdrawModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  portfolio: UserPortfolio;
  onConfirmWithdraw: (amount: number) => void;
}

export const WithdrawModal: React.FC<WithdrawModalProps> = ({
  isOpen,
  onClose,
  lang,
  portfolio,
  onConfirmWithdraw
}) => {
  const isRtl = lang === 'ar';
  const [amount, setAmount] = useState<string>('500');
  const [walletAddr, setWalletAddr] = useState<string>('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);

    if (isNaN(numAmount) || numAmount <= 0) {
      setError(isRtl ? 'يرجى إدخال مبلغ سحب صحيح' : 'Please enter a valid withdrawal amount');
      return;
    }

    if (numAmount > portfolio.balanceUsd) {
      setError(isRtl ? 'المبلغ المطلوب يتجاوز الرصيد المتاح' : 'Amount exceeds available balance');
      return;
    }

    onConfirmWithdraw(numAmount);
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

        <div className="flex items-center gap-2 text-[#ffb4ab] font-bold text-sm mb-1">
          <span className="material-symbols-outlined text-xl">output</span>
          {isRtl ? 'سحب رصيد' : 'Withdraw Funds'}
        </div>

        <h3 className="text-xl font-black text-white mb-2">
          {isRtl ? 'طلب سحب أرباح أو رصيد' : 'Request Funds Withdrawal'}
        </h3>

        <div className="bg-[#171c22] p-3 rounded-xl border border-[#414755]/50 text-xs text-[#c1c6d7] mb-4 font-data-tabular">
          <span>{isRtl ? 'الرصيد المتاح للسحب:' : 'Available Balance:'} </span>
          <strong className="text-[#44e092] font-bold">${portfolio.balanceUsd.toLocaleString('en-US')}</strong>
        </div>

        {error && (
          <div className="bg-[#93000a]/20 border border-[#93000a] text-[#ffb4ab] p-2.5 rounded-xl text-xs mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-[#8b90a0] mb-1 font-medium">
              {isRtl ? 'مبلغ السحب المطلوب (USD):' : 'Withdrawal Amount (USD):'}
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setError('');
              }}
              className="w-full bg-[#171c22] border border-[#414755] rounded-xl px-4 py-3 text-lg font-bold text-white font-data-tabular focus:outline-none focus:border-[#4b8eff]"
              required
            />
          </div>

          <div>
            <label className="block text-xs text-[#8b90a0] mb-1 font-medium">
              {isRtl ? 'عنوان المحفظة المستقبلة أو الآيبان:' : 'Receiving Wallet Address or IBAN:'}
            </label>
            <input
              type="text"
              value={walletAddr}
              onChange={(e) => setWalletAddr(e.target.value)}
              placeholder="0x... / TRC20... / SA..."
              className="w-full bg-[#171c22] border border-[#414755] rounded-xl px-4 py-3 text-sm text-white font-data-tabular focus:outline-none focus:border-[#4b8eff]"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#ffb4ab] hover:brightness-110 text-[#690005] py-3.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all shadow-lg active:scale-95"
          >
            {isRtl ? 'تأكيد طلب السحب الفوري' : 'Confirm Instant Withdrawal'}
          </button>
        </form>
      </div>
    </div>
  );
};
