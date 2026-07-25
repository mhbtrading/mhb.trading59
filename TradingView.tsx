import React, { useState, useEffect } from 'react';
import { Language, MarketAsset, OrderBookItem, LiveSignalAlert } from '../types';

interface TradingViewProps {
  assets: MarketAsset[];
  selectedSymbol: string;
  setSelectedSymbol: (symbol: string) => void;
  lang: Language;
  buyOrderBook: OrderBookItem[];
  sellOrderBook: OrderBookItem[];
  alerts: LiveSignalAlert[];
  onExecuteTrade: (type: 'buy' | 'sell', symbol: string, amount: number, price: number) => void;
}

export const TradingView: React.FC<TradingViewProps> = ({
  assets,
  selectedSymbol,
  setSelectedSymbol,
  lang,
  buyOrderBook,
  sellOrderBook,
  alerts,
  onExecuteTrade
}) => {
  const isRtl = lang === 'ar';

  const currentAsset = assets.find(a => a.symbol === selectedSymbol) || assets[0];

  const [orderType, setOrderType] = useState<'buy' | 'sell'>('buy');
  const [executionType, setExecutionType] = useState<'limit' | 'market' | 'stop'>('limit');
  const [inputPrice, setInputPrice] = useState<number>(currentAsset.price);
  const [inputAmount, setInputAmount] = useState<string>('0.05');
  const [activeTimeframe, setActiveTimeframe] = useState<'1H' | '4H' | '1D' | '1W'>('1H');
  const [showRsi, setShowRsi] = useState(true);

  // Currency Swap state
  const [swapFrom, setSwapFrom] = useState('USD');
  const [swapTo, setSwapTo] = useState('BTC');
  const [swapAmount, setSwapAmount] = useState('1000');
  const [swapResult, setSwapResult] = useState('0.0155');

  useEffect(() => {
    setInputPrice(currentAsset.price);
  }, [selectedSymbol, currentAsset]);

  const handlePercentageClick = (pct: number) => {
    const totalMarginUsd = 25000;
    const usdAmount = totalMarginUsd * (pct / 100);
    const amountInAsset = (usdAmount / currentAsset.price).toFixed(4);
    setInputAmount(amountInAsset);
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(inputAmount) || 0.01;
    onExecuteTrade(orderType, currentAsset.symbol, numAmount, inputPrice);
  };

  const handleSwapSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(isRtl ? `تم تحويل ${swapAmount} ${swapFrom} إلى ${swapTo} بنجاح!` : `Successfully converted ${swapAmount} ${swapFrom} to ${swapTo}!`);
  };

  return (
    <div className="w-full space-y-6">
      {/* Top Asset Selection Ticker Bar */}
      <div className="glass-card p-4 rounded-2xl border border-[#414755] flex flex-wrap items-center justify-between gap-4">
        {/* Asset Pair Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {assets.map((asset) => (
            <button
              key={asset.symbol}
              onClick={() => setSelectedSymbol(asset.symbol)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold font-data-tabular transition-all whitespace-nowrap flex items-center gap-1.5 ${
                selectedSymbol === asset.symbol
                  ? 'bg-[#4b8eff] text-[#001a41] shadow-md shadow-[#4b8eff]/20'
                  : 'bg-[#171c22] text-[#c1c6d7] hover:bg-[#252a31]'
              }`}
            >
              <span>{asset.symbol}</span>
              <span className={asset.change24h >= 0 ? 'text-[#44e092]' : 'text-[#ffb4ab]'}>
                ${asset.price.toLocaleString('en-US')}
              </span>
            </button>
          ))}
        </div>

        {/* 24h Asset Stats */}
        <div className="flex items-center gap-6 text-xs font-data-tabular">
          <div>
            <div className="text-[10px] text-[#8b90a0]">{isRtl ? 'الأعلى 24س' : '24h High'}</div>
            <div className="font-bold text-white">${currentAsset.high24h.toLocaleString('en-US')}</div>
          </div>
          <div>
            <div className="text-[10px] text-[#8b90a0]">{isRtl ? 'الأدنى 24س' : '24h Low'}</div>
            <div className="font-bold text-white">${currentAsset.low24h.toLocaleString('en-US')}</div>
          </div>
          <div>
            <div className="text-[10px] text-[#8b90a0]">{isRtl ? 'الحجم 24س' : '24h Volume'}</div>
            <div className="font-bold text-[#adc6ff]">{currentAsset.volume24h}</div>
          </div>
        </div>
      </div>

      {/* Main Terminal Grid: Candlestick Chart, Order Terminal, Order Book */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left/Center Column: Live Interactive Chart (8 cols) */}
        <div className="lg:col-span-8 glass-card p-5 rounded-2xl border border-[#414755] flex flex-col justify-between">
          <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="text-lg font-black text-white font-data-tabular">{currentAsset.symbol}</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded font-data-tabular ${
                currentAsset.change24h >= 0 ? 'bg-[#00a665]/20 text-[#44e092]' : 'bg-[#93000a]/20 text-[#ffb4ab]'
              }`}>
                {currentAsset.change24h >= 0 ? '+' : ''}{currentAsset.change24h}%
              </span>
            </div>

            {/* Timeframe & Indicator Selector */}
            <div className="flex items-center gap-2">
              <div className="flex bg-[#171c22] p-1 rounded-lg border border-[#414755]/60 text-xs">
                {(['1H', '4H', '1D', '1W'] as const).map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setActiveTimeframe(tf)}
                    className={`px-2.5 py-1 rounded font-bold ${
                      activeTimeframe === tf ? 'bg-[#4b8eff] text-[#001a41]' : 'text-[#c1c6d7] hover:text-white'
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setShowRsi(!showRsi)}
                className={`px-2.5 py-1 rounded border text-xs font-bold ${
                  showRsi ? 'bg-[#4b8eff]/20 text-[#adc6ff] border-[#4b8eff]' : 'border-[#414755] text-[#8b90a0]'
                }`}
              >
                RSI (14)
              </button>
            </div>
          </div>

          {/* Interactive Chart Canvas Simulation */}
          <div className="h-96 w-full chart-grid rounded-xl p-4 bg-[#0a0f14] border border-[#2B3139] relative flex flex-col justify-between overflow-hidden">
            {/* Price horizontal grid lines */}
            <div className="absolute inset-0 flex flex-col justify-between p-2 pointer-events-none text-[10px] text-[#8b90a0] font-data-tabular">
              <div className="border-b border-dashed border-[#2B3139] pb-1">${(currentAsset.price * 1.02).toFixed(2)}</div>
              <div className="border-b border-dashed border-[#2B3139] pb-1">${currentAsset.price.toFixed(2)}</div>
              <div className="border-b border-dashed border-[#2B3139] pb-1">${(currentAsset.price * 0.98).toFixed(2)}</div>
            </div>

            {/* Candlestick Bars */}
            <div className="h-72 w-full flex items-end justify-between gap-2 z-10 pt-6">
              {[
                { h: 'h-28', color: 'bg-[#44e092]' },
                { h: 'h-36', color: 'bg-[#44e092]' },
                { h: 'h-20', color: 'bg-[#ffb4ab]' },
                { h: 'h-48', color: 'bg-[#44e092]' },
                { h: 'h-32', color: 'bg-[#ffb4ab]' },
                { h: 'h-40', color: 'bg-[#44e092]' },
                { h: 'h-24', color: 'bg-[#ffb4ab]' },
                { h: 'h-52', color: 'bg-[#44e092]' },
                { h: 'h-44', color: 'bg-[#ffb4ab]' },
                { h: 'h-60', color: 'bg-[#44e092]' },
              ].map((bar, idx) => (
                <div key={idx} className="flex flex-col items-center flex-1 h-full justify-end group cursor-pointer">
                  <div className={`w-1 h-full bg-[#414755]/40 absolute opacity-0 group-hover:opacity-100 transition-opacity`} />
                  <div className={`w-3 ${bar.h} ${bar.color} rounded-sm shadow-md group-hover:brightness-125 transition-all`} />
                </div>
              ))}
            </div>

            {/* RSI Sub-indicator panel */}
            {showRsi && (
              <div className="h-16 w-full border-t border-[#2B3139] pt-1 flex flex-col justify-between text-[9px] text-[#8b90a0]">
                <span>RSI(14): 64.20 (Overbought threshold 70.00)</span>
                <div className="h-8 w-full bg-[#171c22] rounded flex items-center px-1 overflow-hidden">
                  <svg className="w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
                    <path d="M 0,15 Q 25,5 50,12 T 100,8" fill="none" stroke="#adc6ff" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Order Placement Form Terminal (4 cols) */}
        <div className="lg:col-span-4 glass-card p-5 rounded-2xl border border-[#414755] flex flex-col justify-between">
          <div>
            {/* Buy / Sell Tabs */}
            <div className="grid grid-cols-2 gap-2 p-1 bg-[#171c22] rounded-xl border border-[#414755]/60 mb-4">
              <button
                onClick={() => setOrderType('buy')}
                className={`py-2 rounded-lg font-black text-xs transition-all ${
                  orderType === 'buy'
                    ? 'bg-[#00a665] text-white shadow-md shadow-[#00a665]/30'
                    : 'text-[#c1c6d7] hover:text-white'
                }`}
              >
                {isRtl ? 'شراء (Buy)' : 'Buy'}
              </button>
              <button
                onClick={() => setOrderType('sell')}
                className={`py-2 rounded-lg font-black text-xs transition-all ${
                  orderType === 'sell'
                    ? 'bg-[#93000a] text-white shadow-md shadow-[#93000a]/30'
                    : 'text-[#c1c6d7] hover:text-white'
                }`}
              >
                {isRtl ? 'بيع (Sell)' : 'Sell'}
              </button>
            </div>

            {/* Execution Type Selector */}
            <div className="flex gap-2 text-xs font-semibold mb-4">
              {(['limit', 'market', 'stop'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setExecutionType(type)}
                  className={`px-3 py-1 rounded-lg border capitalize ${
                    executionType === type
                      ? 'bg-[#30353c] text-[#adc6ff] border-[#4b8eff]'
                      : 'border-[#414755]/60 text-[#8b90a0] hover:text-white'
                  }`}
                >
                  {type === 'limit' ? (isRtl ? 'محدد' : 'Limit') : type === 'market' ? (isRtl ? 'سوقي' : 'Market') : (isRtl ? 'إيقاف خسارة' : 'Stop-Loss')}
                </button>
              ))}
            </div>

            {/* Order Form */}
            <form onSubmit={handleOrderSubmit} className="space-y-4">
              {/* Price Field */}
              <div>
                <label className="block text-xs text-[#8b90a0] mb-1 font-medium">
                  {isRtl ? 'سعر التنفيذ (USD):' : 'Order Price (USD):'}
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={inputPrice}
                  onChange={(e) => setInputPrice(Number(e.target.value))}
                  disabled={executionType === 'market'}
                  className="w-full bg-[#171c22] border border-[#414755] rounded-xl px-3 py-2 text-sm text-white font-data-tabular focus:outline-none focus:border-[#4b8eff]"
                />
              </div>

              {/* Amount Field */}
              <div>
                <label className="block text-xs text-[#8b90a0] mb-1 font-medium">
                  {isRtl ? 'الكمية المراد تداولها:' : 'Amount to Trade:'}
                </label>
                <input
                  type="text"
                  value={inputAmount}
                  onChange={(e) => setInputAmount(e.target.value)}
                  className="w-full bg-[#171c22] border border-[#414755] rounded-xl px-3 py-2 text-sm text-white font-data-tabular focus:outline-none focus:border-[#4b8eff]"
                />
              </div>

              {/* Margin Quick Percent Buttons */}
              <div className="grid grid-cols-4 gap-1.5 pt-1">
                {[25, 50, 75, 100].map((pct) => (
                  <button
                    type="button"
                    key={pct}
                    onClick={() => handlePercentageClick(pct)}
                    className="bg-[#252a31] hover:bg-[#30353c] text-xs font-bold text-[#c1c6d7] py-1.5 rounded-lg border border-[#414755]/50 transition-colors"
                  >
                    {pct}%
                  </button>
                ))}
              </div>

              {/* Order Total Value */}
              <div className="bg-[#171c22] p-3 rounded-xl border border-[#414755]/40 text-xs font-data-tabular flex justify-between">
                <span className="text-[#8b90a0]">{isRtl ? 'الإجمالي التقديري:' : 'Est. Order Value:'}</span>
                <span className="font-bold text-white">
                  ${((parseFloat(inputAmount) || 0) * inputPrice).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>

              {/* Execute Button */}
              <button
                type="submit"
                className={`w-full py-3.5 rounded-xl font-black text-xs text-white uppercase tracking-wider transition-all active:scale-95 shadow-lg ${
                  orderType === 'buy'
                    ? 'bg-[#00a665] hover:brightness-110 shadow-[#00a665]/25'
                    : 'bg-[#93000a] hover:brightness-110 shadow-[#93000a]/25'
                }`}
              >
                {orderType === 'buy'
                  ? (isRtl ? `تنفيذ أمر شراء ${currentAsset.symbol}` : `Execute Buy ${currentAsset.symbol}`)
                  : (isRtl ? `تنفيذ أمر بيع ${currentAsset.symbol}` : `Execute Sell ${currentAsset.symbol}`)}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Grid Row: Order Book & Currency Swap & Live Market Signals */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Live Order Book (5 cols) */}
        <div className="lg:col-span-5 glass-card p-5 rounded-2xl border border-[#414755]">
          <h3 className="font-bold text-white text-sm mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-[#4b8eff]">list_alt</span>
            {isRtl ? 'سجل الأوامر المباشر (Order Book)' : 'Live Order Book'}
          </h3>

          <div className="grid grid-cols-2 gap-4 text-xs font-data-tabular">
            {/* Buy Orders */}
            <div>
              <div className="text-[#00a665] font-bold pb-1 border-b border-[#414755] mb-2">
                {isRtl ? 'طلبات الشراء (Bids)' : 'Buy Bids'}
              </div>
              <div className="space-y-1">
                {buyOrderBook.map((item, i) => (
                  <div key={i} className="flex justify-between text-[11px] hover:bg-[#00a665]/10 p-0.5 rounded">
                    <span className="text-[#44e092] font-semibold">${item.price.toFixed(2)}</span>
                    <span className="text-[#c1c6d7]">{item.amount}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sell Orders */}
            <div>
              <div className="text-[#ffb4ab] font-bold pb-1 border-b border-[#414755] mb-2">
                {isRtl ? 'طلبات البيع (Asks)' : 'Sell Asks'}
              </div>
              <div className="space-y-1">
                {sellOrderBook.map((item, i) => (
                  <div key={i} className="flex justify-between text-[11px] hover:bg-[#93000a]/10 p-0.5 rounded">
                    <span className="text-[#ffb4ab] font-semibold">${item.price.toFixed(2)}</span>
                    <span className="text-[#c1c6d7]">{item.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Currency Swap Module (4 cols) */}
        <div className="lg:col-span-4 glass-card p-5 rounded-2xl border border-[#414755] flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-white text-sm mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#4b8eff]">published_with_changes</span>
              {isRtl ? 'تبديل العملات الفوري' : 'Instant Currency Swap'}
            </h3>

            <form onSubmit={handleSwapSubmit} className="space-y-3 text-xs">
              <div>
                <label className="text-[#8b90a0] mb-1 block">{isRtl ? 'من:' : 'From:'}</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={swapAmount}
                    onChange={(e) => setSwapAmount(e.target.value)}
                    className="flex-1 bg-[#171c22] border border-[#414755] rounded-xl px-3 py-2 text-white font-data-tabular"
                  />
                  <select
                    value={swapFrom}
                    onChange={(e) => setSwapFrom(e.target.value)}
                    className="bg-[#252a31] border border-[#414755] rounded-xl px-3 py-2 text-white font-bold"
                  >
                    <option value="USD">USD</option>
                    <option value="USDT">USDT</option>
                    <option value="EUR">EUR</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[#8b90a0] mb-1 block">{isRtl ? 'إلى:' : 'To:'}</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={(parseFloat(swapAmount) / currentAsset.price).toFixed(4)}
                    readOnly
                    className="flex-1 bg-[#171c22] border border-[#414755] rounded-xl px-3 py-2 text-[#adc6ff] font-bold font-data-tabular"
                  />
                  <select
                    value={swapTo}
                    onChange={(e) => setSwapTo(e.target.value)}
                    className="bg-[#252a31] border border-[#414755] rounded-xl px-3 py-2 text-white font-bold"
                  >
                    <option value="BTC">BTC</option>
                    <option value="ETH">ETH</option>
                    <option value="SOL">SOL</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#4b8eff] hover:brightness-110 text-[#001a41] py-3 rounded-xl font-bold active:scale-95 transition-transform"
              >
                {isRtl ? 'تأكيد التبديل الآن' : 'Confirm Swap'}
              </button>
            </form>
          </div>
        </div>

        {/* Live Signal Alerts Feed (3 cols) */}
        <div className="lg:col-span-3 glass-card p-5 rounded-2xl border border-[#414755]">
          <h3 className="font-bold text-white text-sm mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-[#44e092]">rss_feed</span>
            {isRtl ? 'إشارات وتنبيهات السوق' : 'Live Market Signals'}
          </h3>

          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {alerts.map((a) => (
              <div key={a.id} className="bg-[#171c22] p-2.5 rounded-xl border border-[#414755]/40 text-xs">
                <p className="text-white font-medium leading-snug mb-1">
                  {isRtl ? a.titleAr : a.titleEn}
                </p>
                <span className="text-[10px] text-[#8b90a0]">
                  {isRtl ? a.timeAr : a.timeEn}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
