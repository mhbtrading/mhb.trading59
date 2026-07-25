import React, { useState } from 'react';
import { Language } from '../types';

interface DepositModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onConfirmDeposit: (amount: number) => void;
}

export const DepositModal: React.FC<DepositModalProps> = ({
  isOpen,
  onClose,
  lang,
  onConfirmDeposit
}) => {
  const isRtl = lang === 'ar';
  const [method, setMethod] = useState<'usdt' | 'card' | 'bank'>('usdt');
  const [amount, setAmount] = useState<string>('1000');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (numAmount > 0) {
      onConfirmDeposit(numAmount);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="glass-panel w-full max-w-lg rounded-2xl border border-[#414755] p-6 shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 text-[#8b90a0] hover:text-white transition-colors"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        <div className="flex items-center gap-2 text-[#4b8eff] font-bold text-sm mb-1">
          <span className="material-symbols-outlined text-xl">add_circle</span>
          {isRtl ? 'إيداع أموال سريع' : 'Quick Deposit Funds'}
        </div>

        <h3 className="text-xl font-black text-white mb-4">
          {isRtl ? 'إيداع رصيد جديد في المحفظة' : 'Deposit Funds to Wallet'}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Payment Method Selector */}
          <div>
            <label className="block text-xs text-[#8b90a0] mb-2 font-medium">
              {isRtl ? 'اختر طريقة الدفع الإيداع:' : 'Select Payment Method:'}
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setMethod('usdt')}
                className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                  method === 'usdt'
                    ? 'bg-[#4b8eff]/20 border-[#4b8eff] text-[#adc6ff]'
                    : 'bg-[#171c22] border-[#414755] text-[#c1c6d7]'
                }`}
              >
                <span className="material-symbols-outlined text-lg">currency_bitcoin</span>
                <span>USDT TRC20</span>
              </button>

              <button
                type="button"
                onClick={() => setMethod('card')}
                className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                  method === 'card'
                    ? 'bg-[#4b8eff]/20 border-[#4b8eff] text-[#adc6ff]'
                    : 'bg-[#171c22] border-[#414755] text-[#c1c6d7]'
                }`}
              >
                <span className="material-symbols-outlined text-lg">credit_card</span>
                <span>{isRtl ? 'بطاقة بنكية' : 'Bank Card'}</span>
              </button>

              <button
                type="button"
                onClick={() => setMethod('bank')}
                className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                  method === 'bank'
                    ? 'bg-[#4b8eff]/20 border-[#4b8eff] text-[#adc6ff]'
                    : 'bg-[#171c22] border-[#414755] text-[#c1c6d7]'
                }`}
              >
                <span className="material-symbols-outlined text-lg">account_balance</span>
                <span>{isRtl ? 'تحويل بنكي' : 'Bank Wire'}</span>
              </button>
            </div>
          </div>

          {/* Amount Input */}
          <div>
            <label className="block text-xs text-[#8b90a0] mb-1 font-medium">
              {isRtl ? 'المبلغ المراد إيداعه (USD):' : 'Amount to Deposit (USD):'}
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-[#171c22] border border-[#414755] rounded-xl px-4 py-3 text-lg font-bold text-white font-data-tabular focus:outline-none focus:border-[#4b8eff]"
              required
            />
          </div>

          {/* Crypto Address Details if USDT selected */}
          {method === 'usdt' && (
            <div className="bg-[#171c22] p-4 rounded-xl border border-[#414755]/60 space-y-2">
              <span className="text-[11px] text-[#8b90a0] block">{isRtl ? 'عنوان المحفظة المخصص للإيداع (TRC-20):' : 'Dedicated TRC-20 Deposit Address:'}</span>
              <div className="flex items-center gap-2 bg-[#0f1419] p-2.5 rounded-lg border border-[#2B3139]">
                <span className="text-xs font-data-tabular text-[#adc6ff] font-bold truncate flex-1">
                  TXR99aK88bzPLQ23v9m11zZp8xLm9qQ7Wn
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="bg-[#4b8eff] text-[#001a41] px-2.5 py-1 rounded text-xs font-bold"
                >
                  {copied ? (isRtl ? 'تم النسخ!' : 'Copied!') : (isRtl ? 'نسخ' : 'Copy')}
                </button>
              </div>
            </div>
          )}

          {/* Submit Action */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-[#4b8eff] hover:brightness-110 text-[#001a41] py-3.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#4b8eff]/20 active:scale-95"
            >
              {isRtl ? 'تأكيد عملية الإيداع الآن' : 'Confirm Deposit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
