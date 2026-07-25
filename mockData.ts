import { MarketAsset, Transaction, InvestmentPlan, LiveSignalAlert, UserPortfolio, OrderBookItem, IncomingFund, WalletAlert } from '../types';

export const initialPortfolio: UserPortfolio = {
  balanceUsd: 125430.00,
  profit24h: 1240.50,
  profit24hPercentage: 12.5,
  investedUsd: 45000.00,
  activePlan: 'خطة المحترفين (Pro)',
  activePlanRoi: '12% شهرياً'
};

export const marketAssets: MarketAsset[] = [
  {
    symbol: 'BTC/USD',
    name: 'Bitcoin / US Dollar',
    nameAr: 'بيتكوين / دولار أمريكي',
    price: 64281.50,
    change24h: 2.45,
    high24h: 65100.00,
    low24h: 62840.20,
    volume24h: '18,245.54 BTC',
    category: 'crypto',
    icon: 'currency_bitcoin',
    sparkline: [62100, 62800, 63200, 62900, 63800, 64281]
  },
  {
    symbol: 'ETH/USD',
    name: 'Ethereum / US Dollar',
    nameAr: 'إيثيريوم / دولار أمريكي',
    price: 3421.12,
    change24h: -0.50,
    high24h: 3512.40,
    low24h: 3390.10,
    volume24h: '142,890.12 ETH',
    category: 'crypto',
    icon: 'token',
    sparkline: [3480, 3450, 3410, 3440, 3400, 3421]
  },
  {
    symbol: 'SOL/USD',
    name: 'Solana / US Dollar',
    nameAr: 'سولانا / دولار أمريكي',
    price: 142.88,
    change24h: 5.10,
    high24h: 148.90,
    low24h: 135.20,
    volume24h: '1,240,500 SOL',
    category: 'crypto',
    icon: 'shield',
    sparkline: [134, 136, 139, 141, 140, 142.88]
  },
  {
    symbol: 'XRP/USD',
    name: 'Ripple / US Dollar',
    nameAr: 'ريبل / دولار أمريكي',
    price: 0.6241,
    change24h: -1.45,
    high24h: 0.6480,
    low24h: 0.6110,
    volume24h: '8,450,000 XRP',
    category: 'crypto',
    icon: 'account_balance',
    sparkline: [0.64, 0.635, 0.63, 0.628, 0.621, 0.6241]
  },
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    nameAr: 'أبل العالمية',
    price: 189.42,
    change24h: 1.20,
    high24h: 191.10,
    low24h: 187.80,
    volume24h: '42,100,000 USD',
    category: 'stock',
    icon: 'candlestick_chart',
    sparkline: [186, 187, 188, 187.5, 189, 189.42]
  },
  {
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    nameAr: 'تسلا موتورز',
    price: 175.60,
    change24h: -1.80,
    high24h: 181.20,
    low24h: 173.40,
    volume24h: '38,900,000 USD',
    category: 'stock',
    icon: 'electric_car',
    sparkline: [180, 178, 176, 177, 174, 175.60]
  },
  {
    symbol: 'BNB/USD',
    name: 'BNB Chain / US Dollar',
    nameAr: 'بي إن بي / دولار أمريكي',
    price: 582.40,
    change24h: 1.20,
    high24h: 594.00,
    low24h: 575.10,
    volume24h: '94,200 BNB',
    category: 'crypto',
    icon: 'diamond',
    sparkline: [570, 574, 580, 578, 581, 582.40]
  },
  {
    symbol: 'EUR/USD',
    name: 'Euro / US Dollar',
    nameAr: 'يورو / دولار أمريكي',
    price: 1.0821,
    change24h: -0.05,
    high24h: 1.0860,
    low24h: 1.0805,
    volume24h: '1,200,000 EUR',
    category: 'forex',
    icon: 'euro',
    sparkline: [1.083, 1.0825, 1.082, 1.0822, 1.0818, 1.0821]
  }
];

export const investmentPlans: InvestmentPlan[] = [
  {
    id: 'plan-basic',
    name: 'Basic Plan',
    nameAr: 'الخطة الأساسية',
    tier: 'Entry Level',
    tierAr: 'مستوى الدخول',
    minAmount: 100,
    maxAmount: 1000,
    monthlyRoiMin: 25,
    monthlyRoiMax: 35,
    durationDays: 30,
    riskLevel: 'low',
    riskLevelAr: 'منخفض',
    features: [
      '24/7 Email Technical Support',
      'Weekly Performance Reports',
      'Instant Deposit & Withdrawal',
      'Basic AI Risk Analysis'
    ],
    featuresAr: [
      'دعم فني 24/7 عبر البريد الإلكتروني',
      'تقارير أداء أسبوعية شاملة',
      'إيداع وسحب فوري بدون تأخير',
      'تحليلات مخاطر مبسطة بالذكاء الاصطناعي'
    ]
  },
  {
    id: 'plan-pro',
    name: 'Pro Plan',
    nameAr: 'خطة المحترفين (Pro)',
    tier: 'Accelerated Growth',
    tierAr: 'نمو متسارع',
    minAmount: 1001,
    maxAmount: 5000,
    monthlyRoiMin: 40,
    monthlyRoiMax: 55,
    durationDays: 60,
    riskLevel: 'medium',
    riskLevelAr: 'متوسط',
    isPopular: true,
    features: [
      'Priority Support Desk',
      'Accurate Daily Performance Reports',
      'Zero-Fee Instant Withdrawals',
      'Advanced Market AI Predictions',
      'Automated Re-investment Option'
    ],
    featuresAr: [
      'دعم فني فائق الأولوية على مدار الساعة',
      'تقارير أداء يومية تفصيلية ودقيقة',
      'إيداع وسحب فوري بدون أي رسوم',
      'توقعات تحركات السوق بالذكاء الاصطناعي',
      'خيار التدوير التلقائي للأرباح'
    ]
  },
  {
    id: 'plan-elite',
    name: 'Institutional Plan',
    nameAr: 'الخطة المؤسسية (النخبة)',
    tier: 'Elite Wealth',
    tierAr: 'محفظة النخبة',
    minAmount: 5001,
    maxAmount: 10000,
    monthlyRoiMin: 60,
    monthlyRoiMax: 80,
    durationDays: 90,
    riskLevel: 'high',
    riskLevelAr: 'مرتفع / عالي العائد',
    features: [
      'Dedicated VIP Account Manager 24/7',
      'Real-Time Live Performance Stream',
      'Unlimited High-Volume Withdrawals',
      'Custom Wealth Preservation Strategy',
      'Direct API Access & Order Execution'
    ],
    featuresAr: [
      'مدير حساب شخصي VIP متاح 24/7',
      'بث مباشر لحظي لجميع تحركات وتداولات المحفظة',
      'سحب فوري بدون أي قيود أو حدود',
      'استراتيجية مخصصة لحماية وتنمية الثروات',
      'ربط مباشر عبر API للربط البرمجي'
    ]
  }
];

export const initialTransactions: Transaction[] = [
  {
    id: 'TX-9021',
    type: 'buy',
    typeAr: 'شراء',
    typeEn: 'Buy',
    asset: 'BTC/USD',
    amount: '0.024 BTC',
    valueUsd: 1542.80,
    date: 'منذ ساعتين',
    status: 'completed',
    statusAr: 'مكتمل',
    statusEn: 'Completed'
  },
  {
    id: 'TX-8910',
    type: 'deposit',
    typeAr: 'إيداع نقدي',
    typeEn: 'Cash Deposit',
    asset: 'USD',
    amount: '$5,000.00',
    valueUsd: 5000.00,
    date: 'بالأمس',
    status: 'completed',
    statusAr: 'مكتمل',
    statusEn: 'Completed'
  },
  {
    id: 'TX-8802',
    type: 'sell',
    typeAr: 'بيع',
    typeEn: 'Sell',
    asset: 'ETH/USD',
    amount: '1.25 ETH',
    valueUsd: 4276.40,
    date: '12 مارس',
    status: 'completed',
    statusAr: 'مكتمل',
    statusEn: 'Completed'
  },
  {
    id: 'TX-8740',
    type: 'buy',
    typeAr: 'استثمار خطة Pro',
    typeEn: 'Invest Pro Plan',
    asset: 'Investment Plan',
    amount: '$3,000.00',
    valueUsd: 3000.00,
    date: '10 مارس',
    status: 'completed',
    statusAr: 'مكتمل',
    statusEn: 'Completed'
  }
];

export const buyOrderBook: OrderBookItem[] = [
  { price: 43210.00, amount: 0.421, totalUsd: 18191.41 },
  { price: 43209.50, amount: 1.150, totalUsd: 49690.93 },
  { price: 43208.20, amount: 0.880, totalUsd: 38023.21 },
  { price: 43205.00, amount: 2.500, totalUsd: 108012.50 },
  { price: 43201.10, amount: 0.190, totalUsd: 8208.20 },
];

export const sellOrderBook: OrderBookItem[] = [
  { price: 43211.50, amount: 0.301, totalUsd: 13006.66 },
  { price: 43212.10, amount: 0.770, totalUsd: 33273.32 },
  { price: 43213.00, amount: 1.550, totalUsd: 66980.15 },
  { price: 43215.40, amount: 0.420, totalUsd: 18150.47 },
  { price: 43218.00, amount: 1.200, totalUsd: 51861.60 },
];

export const liveAlerts: LiveSignalAlert[] = [
  {
    id: 'alert-1',
    titleAr: 'اختراق مقاومة BTC عند مستوى $64,000 - زخم شرائي مرتفع',
    titleEn: 'BTC broke $64,000 resistance with strong bullish momentum',
    timeAr: 'منذ دقيقتين',
    timeEn: '2 mins ago',
    type: 'bullish'
  },
  {
    id: 'alert-2',
    titleAr: 'تجمع طلبات شراء كبرى على SOL حول سعر $140.00',
    titleEn: 'Large buy order cluster detected on SOL around $140.00',
    timeAr: 'منذ 15 دقيقة',
    timeEn: '15 mins ago',
    type: 'bullish'
  },
  {
    id: 'alert-3',
    titleAr: 'تحديث خطة الأرباح الشهرية: تم صرف الأرباح لجميع مشتركي خطة Pro',
    titleEn: 'Monthly ROI Distributed: All Pro Plan members received payouts',
    timeAr: 'منذ ساعة',
    timeEn: '1 hour ago',
    type: 'info'
  }
];

export const initialIncomingFunds: IncomingFund[] = [
  {
    id: 'INC-8821',
    txHash: '0x8f19d2...b4e21a',
    sender: 'TRX-Wallet: 0x9a84...e882',
    email: 'mahmoudabdellah22321@gmail.com',
    method: 'USDT (TRC20)',
    amountUsd: 3500.00,
    cryptoAmount: '3,500.00 USDT',
    confirmations: 3,
    maxConfirmations: 3,
    timestamp: 'اليوم، 10:45 ص',
    status: 'completed',
    statusAr: 'مكتمل ومؤكد',
    statusEn: 'Completed & Confirmed'
  },
  {
    id: 'INC-8822',
    txHash: '0x3c82fa...91f00d',
    sender: 'محمود عبد الله (تحويل بنكي - Swift)',
    email: 'mahmoudabdellah22321@gmail.com',
    method: 'Bank Wire',
    amountUsd: 12000.00,
    timestamp: 'اليوم، 09:15 ص',
    confirmations: 2,
    maxConfirmations: 3,
    status: 'processing',
    statusAr: 'جاري التأكيد (2/3)',
    statusEn: 'Processing (2/3)'
  },
  {
    id: 'INC-8823',
    txHash: 'btc-tx-9941a80',
    sender: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
    email: 'investor.vip@mhtrade.io',
    method: 'Bitcoin (BTC)',
    amountUsd: 8400.00,
    cryptoAmount: '0.1306 BTC',
    confirmations: 1,
    maxConfirmations: 3,
    timestamp: 'منذ 30 دقيقة',
    status: 'processing',
    statusAr: 'جاري تدقيق الشبكة (1/3)',
    statusEn: 'Checking Network (1/3)'
  },
  {
    id: 'INC-8824',
    txHash: 'CARD-VISA-9041',
    sender: 'بطاقة فيزا بريميوم (*4821)',
    email: 'mahmoudabdellah22321@gmail.com',
    method: 'Visa / Card',
    amountUsd: 1500.00,
    confirmations: 3,
    maxConfirmations: 3,
    timestamp: 'بالأمس، 06:20 م',
    status: 'completed',
    statusAr: 'مكتمل ومؤكد',
    statusEn: 'Completed & Confirmed'
  }
];

export const initialWalletAlerts: WalletAlert[] = [
  {
    id: 'WALT-101',
    type: 'withdraw',
    titleAr: '🚨 تنبيه طلب سحب جديد!',
    titleEn: '🚨 New Withdrawal Alert!',
    messageAr: 'طلب سحب بقيمة $1,500.00 إلى محفظة USDT (TRC20)',
    messageEn: 'Withdrawal request of $1,500.00 to USDT (TRC20)',
    amount: 1500,
    userEmail: 'mahmoudabdellah22321@gmail.com',
    timestamp: 'منذ 5 دقائق',
    isRead: false,
    txId: 'TX-WD-901',
    status: 'pending'
  },
  {
    id: 'WALT-102',
    type: 'deposit',
    titleAr: '💰 تنبيه إيداع وارد جديد!',
    titleEn: '💰 New Deposit Received Alert!',
    messageAr: 'تم وصول إيداع بقيمة $3,500.00 عبر USDT (TRC20)',
    messageEn: 'Deposit received of $3,500.00 via USDT (TRC20)',
    amount: 3500,
    userEmail: 'mahmoudabdellah22321@gmail.com',
    timestamp: 'منذ ساعتين',
    isRead: true,
    txId: 'TX-DP-882',
    status: 'approved'
  },
  {
    id: 'WALT-103',
    type: 'withdraw',
    titleAr: '🚨 تنبيه طلب سحب مباشر',
    titleEn: '🚨 Direct Withdrawal Alert',
    messageAr: 'تم طلب سحب أرباح بقيمة $750.00 لحساب بنكي محلي',
    messageEn: 'Profit withdrawal request of $750.00 to local bank',
    amount: 750,
    userEmail: 'user.trader@gmail.com',
    timestamp: 'منذ 4 ساعات',
    isRead: true,
    txId: 'TX-WD-898',
    status: 'approved'
  }
];

export const initialManagedUsers = [
  {
    id: 'USR-001',
    email: 'mahmoudabdellah22321@gmail.com',
    name: 'Mahmoud Abdellah (المالك / Site Owner)',
    balanceUsd: 125430.00,
    investedUsd: 45000.00,
    totalProfitUsd: 28450.00,
    kycStatus: 'verified' as const,
    isFrozen: false,
    role: 'owner' as const,
    registeredAt: '2025-01-15',
    activePlan: 'VIP Alpha Multi-Asset Staking'
  },
  {
    id: 'USR-002',
    email: 'investor.vip@mhtrade.io',
    name: 'Sami Al-Mansoor',
    balanceUsd: 48200.00,
    investedUsd: 30000.00,
    totalProfitUsd: 9120.00,
    kycStatus: 'verified' as const,
    isFrozen: false,
    role: 'vip' as const,
    registeredAt: '2025-02-10',
    activePlan: 'خطة النمو اليومي المتسارع'
  },
  {
    id: 'USR-003',
    email: 'khaled.trader@gmail.com',
    name: 'Khaled Hassan',
    balanceUsd: 8500.00,
    investedUsd: 5000.00,
    totalProfitUsd: 640.00,
    kycStatus: 'pending' as const,
    isFrozen: false,
    role: 'user' as const,
    registeredAt: '2025-03-01',
    activePlan: 'خطة المبتدئين'
  },
  {
    id: 'USR-004',
    email: 'suspicious.account@temp.net',
    name: 'M. CryptoBot',
    balanceUsd: 120.00,
    investedUsd: 0.00,
    totalProfitUsd: 0.00,
    kycStatus: 'rejected' as const,
    isFrozen: true,
    role: 'user' as const,
    registeredAt: '2025-03-20',
    activePlan: 'لا توجد خطة نشطة'
  }
];

export const initialDepositAddressConfig = {
  usdtTrc20: 'TX9a84kLm2P9qRtE1vZ882MHTradeUsdt',
  usdtErc20: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
  btcAddress: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
  bankIban: 'AE0303300000112233445566',
  bankSwift: 'MHTRAEADXXX',
  bankName: 'MH Trade Private Investment Bank - Dubai',
  cardGatewayActive: true,
  applePayActive: true,
  requireOwnerApproval: true
};

