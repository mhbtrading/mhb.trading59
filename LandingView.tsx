import React, { useState } from 'react';
import { ActiveView, Language, MarketAsset } from '../types';

interface LandingViewProps {
  setCurrentView: (view: ActiveView) => void;
  lang: Language;
  assets: MarketAsset[];
  onOpenDeposit: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({
  setCurrentView,
  lang,
  assets,
  onOpenDeposit
}) => {
  const isRtl = lang === 'ar';
  const [emailInput, setEmailInput] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState(false);

  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubmittedEmail(true);
      setTimeout(() => {
        onOpenDeposit();
      }, 1200);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#0f1419] text-[#dee3eb] flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-8 pb-16 px-4 md:px-8 max-w-7xl mx-auto w-full overflow-hidden">
        {/* Glow backdrop behind hero */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#4b8eff]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            {/* Live Status Badge */}
            <div className="inline-flex items-center gap-2 bg-[#252a31] px-3.5 py-1.5 rounded-full border border-[#414755] mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-[#44e092] animate-pulse" />
              <span className="text-xs font-semibold text-[#c1c6d7]">
                {isRtl ? 'عمليات التداول المباشرة نشطة حول العالم' : 'Live Global Trading Operations Active'}
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
              {isRtl ? (
                <>تداول المستقبل بـ <span className="text-[#adc6ff]">دقة متناهية.</span></>
              ) : (
                <>Trade the Future with <span className="text-[#adc6ff]">Precision.</span></>
              )}
            </h1>

            <p className="text-[#c1c6d7] text-base md:text-lg max-w-xl mb-8 leading-relaxed">
              {isRtl
                ? 'وصول فوري للأسواق العالمية ببيانات لحظية، أمان بمستوى المؤسسات المالية، وأسرع المحركات للوصول للتنفيذ بدون تأخير.'
                : 'Access global markets with real-time data, institutional-grade security, and the industry\'s lowest latency execution engine.'}
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setCurrentView('trading')}
                className="bg-[#4b8eff] hover:brightness-110 text-[#001a41] px-6 py-3.5 rounded-xl font-bold text-sm flex items-center gap-2 active:scale-95 transition-all shadow-lg shadow-[#4b8eff]/25"
              >
                <span>{isRtl ? 'ابدأ التداول الآن' : 'Get Started Now'}</span>
                <span className="material-symbols-outlined text-xl">arrow_forward</span>
              </button>

              <button
                onClick={() => setCurrentView('plans')}
                className="border border-[#414755] hover:bg-[#252a31] text-white px-6 py-3.5 rounded-xl font-bold text-sm transition-colors"
              >
                {isRtl ? 'خطط الاستثمار' : 'View Investment Plans'}
              </button>
            </div>
          </div>

          {/* Hero Visual UI Card Preview */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#005bc1] to-[#44e092] rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity" />
            <div className="glass-panel p-4 md:p-6 rounded-2xl relative shadow-2xl border border-[#414755]">
              {/* Header preview bar */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#414755]/60 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#ffb4ab]" />
                  <span className="w-3 h-3 rounded-full bg-[#secondary-container]" />
                  <span className="w-3 h-3 rounded-full bg-[#44e092]" />
                  <span className="font-bold text-[#adc6ff] mr-2">ProTrade Terminal v4.2</span>
                </div>
                <div className="flex items-center gap-2 font-data-tabular text-[#44e092] font-bold">
                  <span>BTC/USD $64,281.50</span>
                  <span className="text-[10px] bg-[#00a665]/20 px-1.5 py-0.5 rounded">+2.45%</span>
                </div>
              </div>

              {/* Mock Dashboard UI Graphic */}
              <div className="bg-[#0a0f14] rounded-xl p-3 border border-[#2B3139] space-y-3">
                <div className="flex justify-between items-center text-xs text-[#8b90a0] font-data-tabular">
                  <span>Candlestick 1H</span>
                  <div className="flex gap-2 text-[10px]">
                    <span className="text-[#44e092] font-bold">HIGH: 65,100.00</span>
                    <span className="text-[#ffb4ab] font-bold">LOW: 62,840.20</span>
                  </div>
                </div>

                {/* Simulated Candlesticks */}
                <div className="h-44 w-full chart-grid rounded-lg p-2 flex items-end justify-between gap-1 border border-[#2B3139]/80 relative overflow-hidden">
                  <div className="absolute top-1/2 left-0 right-0 border-t border-dashed border-[#4b8eff]/40" />
                  {[
                    { h: 'h-16', color: 'bg-[#ffb4ab]' },
                    { h: 'h-24', color: 'bg-[#44e092]' },
                    { h: 'h-20', color: 'bg-[#44e092]' },
                    { h: 'h-32', color: 'bg-[#ffb4ab]' },
                    { h: 'h-28', color: 'bg-[#44e092]' },
                    { h: 'h-36', color: 'bg-[#44e092]' },
                    { h: 'h-24', color: 'bg-[#ffb4ab]' },
                    { h: 'h-40', color: 'bg-[#44e092]' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex flex-col items-center flex-1 h-full justify-end">
                      <div className={`w-2.5 ${item.h} ${item.color} rounded-sm shadow-sm`} />
                    </div>
                  ))}
                </div>

                {/* Simulated Order Action Bar */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button 
                    onClick={() => setCurrentView('trading')}
                    className="bg-[#00a665] hover:bg-[#00a665]/90 text-white font-bold py-2 rounded-lg text-xs shadow-md transition-all active:scale-95"
                  >
                    {isRtl ? 'شراء (Buy BTC)' : 'Buy BTC'}
                  </button>
                  <button 
                    onClick={() => setCurrentView('trading')}
                    className="bg-[#93000a] hover:bg-[#93000a]/90 text-white font-bold py-2 rounded-lg text-xs shadow-md transition-all active:scale-95"
                  >
                    {isRtl ? 'بيع (Sell BTC)' : 'Sell BTC'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ticker Marquee Bar */}
      <section className="bg-[#171c22] py-3 border-y border-[#414755]/50 overflow-hidden select-none">
        <div className="marquee">
          <div className="marquee-content gap-8 px-4 items-center">
            {assets.concat(assets).map((asset, idx) => (
              <div key={idx} className="flex items-center gap-2 font-data-tabular text-sm">
                <span className="text-[#c1c6d7] font-semibold">{asset.symbol}</span>
                <span className="text-white font-bold">${asset.price.toLocaleString('en-US')}</span>
                <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${
                  asset.change24h >= 0 
                    ? 'text-[#44e092] bg-[#00a665]/10' 
                    : 'text-[#ffb4ab] bg-[#93000a]/10'
                }`}>
                  {asset.change24h >= 0 ? '+' : ''}{asset.change24h}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built for Professional Traders */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white mb-3">
            {isRtl ? 'صُمّم للمتداولين المحترفين' : 'Built for Professional Traders'}
          </h2>
          <div className="h-1 w-20 bg-[#4b8eff] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-2xl border border-[#414755] hover:border-[#4b8eff] transition-all group">
            <div className="w-12 h-12 bg-[#4b8eff]/10 rounded-xl flex items-center justify-center text-[#4b8eff] mb-4 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-3xl">bar_chart</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              {isRtl ? 'بيانات لحظية عالية السرعة' : 'Real-Time Data'}
            </h3>
            <p className="text-[#c1c6d7] text-sm leading-relaxed">
              {isRtl 
                ? 'تغذية أسعار من أكبر البورصات العالمية بسرعة فائق أجزاء من الثانية لمعالجة أوامرك بدقة.'
                : 'Ultra-low latency price feeds directly from global exchanges with sub-millisecond execution times.'}
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-[#414755] hover:border-[#4b8eff] transition-all group">
            <div className="w-12 h-12 bg-[#4b8eff]/10 rounded-xl flex items-center justify-center text-[#4b8eff] mb-4 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-3xl">candlestick_chart</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              {isRtl ? 'رسوم بيانية متقدمة' : 'Advanced Charting'}
            </h3>
            <p className="text-[#c1c6d7] text-sm leading-relaxed">
              {isRtl
                ? 'أكثر من 100 مؤشر فني وأدوات رسم مدمجة في واجهة فائقة السرعة مع تحليلات ذكية.'
                : 'Over 100+ technical indicators and drawing tools built into a lightning-fast, customizable interface.'}
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-[#414755] hover:border-[#4b8eff] transition-all group">
            <div className="w-12 h-12 bg-[#4b8eff]/10 rounded-xl flex items-center justify-center text-[#4b8eff] mb-4 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-3xl">headset_mic</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              {isRtl ? 'دعم فني مخصص 24/7' : '24/7 Dedicated Support'}
            </h3>
            <p className="text-[#c1c6d7] text-sm leading-relaxed">
              {isRtl
                ? 'فريق من الخبراء متواجد على مدار الساعة للمساعدة في الاستفسارات التقنية والمالية.'
                : 'Dedicated professional support desk available around the clock to assist with technical or account queries.'}
            </p>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="bg-[#252a31] py-16 px-4 md:px-8 border-y border-[#414755]/50">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <div className="w-14 h-14 bg-[#00a665]/20 text-[#44e092] rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-[#00a665]/10">
              <span className="material-symbols-outlined text-3xl">shield_lock</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              {isRtl ? 'أصولك المالية محصّنة بأمان.' : 'Your Assets, Protected.'}
            </h2>
            <p className="text-[#c1c6d7] text-base mb-8 leading-relaxed max-w-xl">
              {isRtl
                ? 'نستخدم بروتوكولات أمان متعددة الطبقات لضمان بقاء أموالك وبياناتك في أمان تام دون أي مخاطر. يتم اختبار البنية التحتية يومياً.'
                : 'We employ multi-layer security protocols to ensure your funds and data remain untouchable. Our infrastructure is stress-tested daily by leading cybersecurity firms.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[#44e092]">check_circle</span>
                <div>
                  <h4 className="font-bold text-sm text-white">{isRtl ? 'التخزين البارد' : 'Cold Storage'}</h4>
                  <p className="text-xs text-[#c1c6d7]">{isRtl ? '98% من الأصول مخزنة أوفلاين' : '98% of assets stored offline'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[#44e092]">check_circle</span>
                <div>
                  <h4 className="font-bold text-sm text-white">{isRtl ? 'تشفير عالي المستوى' : 'Military Encryption'}</h4>
                  <p className="text-xs text-[#c1c6d7]">{isRtl ? 'معايير AES-256 عالمية' : 'AES-256 standards globally'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[#44e092]">check_circle</span>
                <div>
                  <h4 className="font-bold text-sm text-white">{isRtl ? 'حماية ثنائية WebAuthn' : '2FA & Hardware Keys'}</h4>
                  <p className="text-xs text-[#c1c6d7]">{isRtl ? 'دعم مفاتيح الأمان الفيزيائية' : 'Hardware key support included'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[#44e092]">check_circle</span>
                <div>
                  <h4 className="font-bold text-sm text-white">{isRtl ? 'شهادة SOC2' : 'SOC2 Compliant'}</h4>
                  <p className="text-xs text-[#c1c6d7]">{isRtl ? 'تدقيق مستقل سنوياً' : 'Independently audited annually'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full max-w-md flex justify-center">
            <div className="w-80 h-80 rounded-full bg-gradient-to-tr from-[#1b2026] to-[#30353c] border border-[#414755] flex flex-col items-center justify-center text-center p-6 glow-blue relative">
              <div className="flex gap-4 mb-4 text-[#4b8eff]">
                <span className="material-symbols-outlined text-5xl">lock</span>
                <span className="material-symbols-outlined text-5xl">fingerprint</span>
              </div>
              <span className="text-xs font-bold text-[#adc6ff] uppercase tracking-widest mb-4">
                {isRtl ? 'ثقة المؤسسات المالية' : 'Institutional Trust'}
              </span>
              <div className="flex gap-3 text-[#c1c6d7]/60">
                <span className="material-symbols-outlined">security</span>
                <span className="material-symbols-outlined">verified_user</span>
                <span className="material-symbols-outlined">policy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join CTA Section */}
      <section className="py-20 px-4 md:px-8 text-center relative overflow-hidden">
        <div className="max-w-2xl mx-auto relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
            {isRtl ? 'انضم لأكثر من 2 مليون متداول' : 'Join 2M+ Traders Worldwide'}
          </h2>
          <p className="text-[#c1c6d7] text-base mb-8">
            {isRtl 
              ? 'اختبر قوة شاشات التداول الاحترافية على أي جهاز. رحلتك في أسواق المال تبدأ هنا.'
              : 'Experience the power of a professional trading terminal on any device. Your journey starts here.'}
          </p>

          <form onSubmit={handleCreateAccount} className="bg-[#171c22] p-2 rounded-2xl border border-[#414755] max-w-md mx-auto flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder={isRtl ? 'أدخل بريدك الإلكتروني' : 'Enter your work email'}
              className="flex-1 bg-transparent text-sm text-white px-4 py-3 focus:outline-none placeholder-[#8b90a0]"
              required
            />
            <button 
              type="submit"
              className="bg-[#4b8eff] hover:brightness-110 text-[#001a41] px-6 py-3 rounded-xl font-bold text-xs whitespace-nowrap active:scale-95 transition-all shadow-md shadow-[#4b8eff]/20"
            >
              {submittedEmail ? (isRtl ? 'جاري إنشاء الحساب...' : 'Creating Account...') : (isRtl ? 'أنشئ حساب مجاني' : 'Create Free Account')}
            </button>
          </form>
          <p className="mt-3 text-xs text-[#8b90a0]">
            {isRtl ? 'لا تتطلب بطاقة ائتمان. التداول ينطوي على مخاطر رأس المال.' : 'No credit card required. Trading involves risk of loss.'}
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full mt-auto bg-[#1b2026] border-t border-[#414755] py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-sm">
          <div>
            <div className="font-extrabold text-xl text-white mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#4b8eff]">candlestick_chart</span>
              MH Trade Financial
            </div>
            <p className="text-[#c1c6d7] text-xs leading-relaxed mb-4">
              {isRtl 
                ? 'نوفر سيولة عالية وتكنولوجيا متقدمة للمتداولين والمستثمرين المحترفين حول العالم منذ 2012.'
                : 'Providing high-performance liquidity and technology for professional retail traders globally since 2012.'}
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-3">{isRtl ? 'المنتجات' : 'Product'}</h4>
            <div className="flex flex-col gap-2 text-xs text-[#c1c6d7]">
              <button onClick={() => setCurrentView('trading')} className="text-right hover:text-[#4b8eff] transition-colors">{isRtl ? 'منصة سطح المكتب' : 'Desktop App'}</button>
              <button onClick={() => setCurrentView('trading')} className="text-right hover:text-[#4b8eff] transition-colors">{isRtl ? 'تطبيق الجوال' : 'Mobile App'}</button>
              <button onClick={() => setCurrentView('plans')} className="text-right hover:text-[#4b8eff] transition-colors">{isRtl ? 'خطط الاستثمار' : 'Investment Plans'}</button>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-3">{isRtl ? 'القانونية والدعم' : 'Legal & Support'}</h4>
            <div className="flex flex-col gap-2 text-xs text-[#c1c6d7]">
              <span className="cursor-pointer hover:text-[#4b8eff]">{isRtl ? 'سياسة الخصوصية' : 'Privacy Policy'}</span>
              <span className="cursor-pointer hover:text-[#4b8eff]">{isRtl ? 'شروط الخدمة' : 'Terms of Service'}</span>
              <span className="cursor-pointer hover:text-[#4b8eff]">{isRtl ? 'مركز الدعم' : 'Help Center'}</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-3">{isRtl ? 'الموارد' : 'Resources'}</h4>
            <div className="flex flex-col gap-2 text-xs text-[#c1c6d7]">
              <span className="cursor-pointer hover:text-[#4b8eff]">{isRtl ? 'أخبار الأسواق' : 'Market News'}</span>
              <span className="cursor-pointer hover:text-[#4b8eff]">{isRtl ? 'أكاديمية التداول' : 'Trading Academy'}</span>
              <span className="cursor-pointer hover:text-[#4b8eff]">{isRtl ? 'تواصل معنا' : 'Contact Us'}</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 border-t border-[#414755]/50 flex flex-col md:flex-row justify-between items-center text-xs text-[#8b90a0] gap-4">
          <span>© 2026 MH Trade Financial. All rights reserved.</span>
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-lg">security</span>
            <span className="material-symbols-outlined text-lg">verified</span>
            <span className="material-symbols-outlined text-lg">payments</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
