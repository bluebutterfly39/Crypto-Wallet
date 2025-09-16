export interface User {
  id: string;
  email: string;
  username: string;
  password: string;
  isAdmin?: boolean; // Added isAdmin property as optional
}

export interface Wallet {
  id: string;
  type: 'BTC' | 'ETH' | 'TRX';
  name?: string;
  address: string;
  balance: number;
  usdValue: number;
}

export interface NewWallet {
  accountName: string;
  bitcoin: {
    address: string;
    addressType: string;
    balance: string;
  };
  ethereum: {
    address: string;
    addressType: string;
    balance: string;
  };
  tron: {
    address: string;
    addressType: string;
    balance: string;
  };
  walletGroupId: string;
}

export interface BankDetails {
  accountNumber: string;
  routingNumber: string;
  referenceCode: string;
  bankName: string;
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'swap' | string;
  amount: number;
  cryptocurrency: string;
  status: 'completed' | 'pending' | 'failed' | string;
  timestamp: string | Date;
  hash?: string;
  from?: string;
  to?: string;
  value?: string | number;
}
