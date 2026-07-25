export type ActiveView = 'landing' | 'dashboard' | 'plans' | 'trading' | 'wallet' | 'incoming_funds' | 'wallet_control' | 'owner_portal';

export type Language = 'ar' | 'en';

export interface AuthUser {
  email: string;
  isLoggedIn: boolean;
  name?: string;
  role: 'user' | 'admin' | 'owner';
}

export interface ManagedUserAccount {
  id: string;
  email: string;
  name: string;
  balanceUsd: number;
  investedUsd: number;
  totalProfitUsd: number;
  kycStatus: 'verified' | 'pending' | 'rejected';
  isFrozen: boolean;
  role: 'user' | 'vip' | 'admin' | 'owner';
  registeredAt: string;
  activePlan: string;
}

export interface DepositAddressConfig {
  usdtTrc20: string;
  usdtErc20: string;
  btcAddress: string;
  bankIban: string;
  bankSwift: string;
  bankName: string;
  cardGatewayActive: boolean;
  applePayActive: boolean;
  requireOwnerApproval: boolean;
}

export interface IncomingFund {
  id: string;
  txHash: string;
  sender: string;
  email: string;
  method: 'USDT (TRC20)' | 'USDT (ERC20)' | 'Bitcoin (BTC)' | 'Bank Wire' | 'Visa / Card' | 'Apple Pay';
  amountUsd: number;
  cryptoAmount?: string;
  confirmations: number;
  maxConfirmations: number;
  timestamp: string;
  status: 'completed' | 'processing' | 'pending_verification';
  statusAr: string;
  statusEn: string;
}

export interface WalletAlert {
  id: string;
  type: 'deposit' | 'withdraw' | 'incoming_fund';
  titleAr: string;
  titleEn: string;
  messageAr: string;
  messageEn: string;
  amount: number;
  userEmail: string;
  timestamp: string;
  isRead: boolean;
  txId: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
}

export interface MarketAsset {
  symbol: string;
  name: string;
  nameAr: string;
  price: number;
  change24h: number;
  high24h: number;
  low24h: number;
  volume24h: string;
  category: 'crypto' | 'stock' | 'forex';
  icon: string;
  sparkline: number[];
}

export interface Transaction {
  id: string;
  type: 'buy' | 'sell' | 'deposit' | 'withdraw';
  typeAr: string;
  typeEn: string;
  asset: string;
  amount: string;
  valueUsd: number;
  date: string;
  status: 'completed' | 'pending' | 'failed';
  statusAr: string;
  statusEn: string;
}

export interface InvestmentPlan {
  id: string;
  name: string;
  nameAr: string;
  tier: string;
  tierAr: string;
  minAmount: number;
  maxAmount: number;
  monthlyRoiMin: number;
  monthlyRoiMax: number;
  durationDays: number;
  riskLevel: 'low' | 'medium' | 'high';
  riskLevelAr: string;
  isPopular?: boolean;
  features: string[];
  featuresAr: string[];
}

export interface OrderBookItem {
  price: number;
  amount: number;
  totalUsd: number;
}

export interface LiveSignalAlert {
  id: string;
  titleAr: string;
  titleEn: string;
  timeAr: string;
  timeEn: string;
  type: 'bullish' | 'bearish' | 'info';
}

export interface UserPortfolio {
  balanceUsd: number;
  profit24h: number;
  profit24hPercentage: number;
  investedUsd: number;
  activePlan: string;
  activePlanRoi: string;
}
