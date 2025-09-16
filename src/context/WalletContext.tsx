import React, { createContext, useContext, useState, useEffect } from "react";
import { Wallet, BankDetails, Transaction, NewWallet } from "../types";
import { useAuth } from "./AuthContext";
import { useToast } from "@/components/ui/use-toast";

interface WalletContextType {
  wallets: NewWallet[];
  importedWallets: Wallet[];
  bankDetails: BankDetails | null;
  transactions: Transaction[];
  isLoading: boolean;
  totalBalanceUSD: number;
  initiateDeposit: (amount: number) => Promise<void>;
  initiateWithdrawal: (walletType: string, amount: number, address: string) => Promise<void>;
  refreshWallets: () => Promise<void>;
  createWallet: (newWallet: NewWallet) => Promise<void>;
  importWallet: (address: string, accountName: string, addressType: 'BTC' | 'ETH' | 'TRX', balance: string) => Promise<void>;
  getAllWallets: (newWallet: NewWallet) => Promise<void>;
  setAllWallets: (walletsArray: WalletData[]) => Promise<void>;
  updateTwoWallets: (sendAddress: string, receiveAddress: string, amount: number) => Promise<void>;
  initiateSwap: (fromWalletType: string, toWalletType: string, amount: number) => Promise<void>;
  buyToken: (walletType: string, amount: number) => Promise<void>;
  deleteWallet: (walletId: string) => Promise<void>;
  updateWallet: (walletId: string, newWalletName: string) => Promise<void>;
  getAllAccounts: () => Promise<{ accountName: string; wallets: { type: 'BTC' | 'ETH' | 'TRX'; address: string; balance: number; usdValue: number; }[]; totalBalanceUSD: number; }[]>;
}

interface WalletData {
  accountName: string;
  walletGroupId: string;
  wallets: {
    bitcoin: {
      address: string;
      addressType: string;
      balance: number;
      lastUpdated: string;
    };
    ethereum: {
      address: string;
      addressType: string;
      balance: number;
      lastUpdated: string;
    };
    tron: {
      address: string;
      addressType: string;
      balance: number;
      lastUpdated: string;
    };
  };
}

interface ImportWalletData {
  accountName: string;
  walletGroupId: string;
  wallets: {
    [key: string]: {
      address: string;
      addressType: string;
      balance: number;
      lastUpdated: string;
    };
  };
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

function generateRandomAddress(type: 'BTC' | 'ETH' | 'TRX'): string {
  if (type === 'BTC') {
    return `bc1${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
  } else if (type === 'ETH' || type === 'TRX') {
    return `0x${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
  }
  return '';
}

function generateBankDetails(): BankDetails {
  return {
    accountNumber: `${Math.floor(Math.random() * 10000000000)}`.padStart(10, '0'),
    routingNumber: '072403473',
    referenceCode: `FLX-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
    bankName: 'FlowLux Banking Partner'
  };
}

function generateMockTransactions(userId: string): Transaction[] {
  const past7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return date;
  });

  return past7Days.flatMap(date => {
    return Array.from({ length: Math.floor(Math.random() * 4) }, () => ({
      id: Math.floor(Math.random() * 10000000).toString(),
      type: 'transfer',
      amount: parseFloat((Math.random() * 2).toFixed(6)),
      cryptocurrency: 'ETH',
      status: 'completed',
      timestamp: date.toISOString(),
      hash: `0x${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`,
      from: generateRandomAddress('ETH'),
      to: generateRandomAddress('ETH'),
      value: parseFloat((Math.random() * 2).toFixed(6))
    }));
  });
}

export const WalletProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [wallets, setWallets] = useState<NewWallet[]>([]);
  const [importedWallets, setImportedWallet] = useState<Wallet[]>([]);
  const [bankDetails, setBankDetails] = useState<BankDetails | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { toast } = useToast();

  // Calculate total balance in USD
  const totalBalanceUSD = wallets.reduce((sum, wallet) => {
    if (!wallet) return sum;

    const btcBalance = parseFloat(wallet.bitcoin?.balance || '0');
    const ethBalance = parseFloat(wallet.ethereum?.balance || '0');
    const trxBalance = parseFloat(wallet.tron?.balance || '0');

    const btcValue = btcBalance * 55000; // Example BTC price
    const ethValue = ethBalance * 3000; // Example ETH price
    const trxValue = trxBalance * 1.0; // Example TRX price

    return sum + btcValue + ethValue + trxValue;
  }, 0);

  // Initialize user wallets and bank details
  useEffect(() => {
    if (user) {
      setIsLoading(true);
      // Load saved wallets from localStorage if available
      const savedWallets = localStorage.getItem('wallets');
      if (savedWallets) {
        try {
          const parsedWallets = JSON.parse(savedWallets);
          setWallets(parsedWallets);
        } catch (error) {
          console.error('Failed to parse saved wallets:', error);
        }
      }

      setBankDetails(generateBankDetails());
      setTransactions(generateMockTransactions(user.id));
      refreshWallets();
      setIsLoading(false);
    } else {
      setWallets([]);
      setBankDetails(null);
      setTransactions([]);
    }
  }, [user]);

  const refreshWallets = async () => {
    if (!user) return;

    setIsLoading(true);
    try {
      // Simulate API call to get latest prices
      await new Promise(resolve => setTimeout(resolve, 800));

      // No need to update USD values as they're calculated on the fly using totalBalanceUSD
      setWallets(current => [...current]);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Refresh Failed",
        description: "Could not update wallet information",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const initiateDeposit = async (amount: number) => {
    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      if (amount <= 0) {
        throw new Error("Amount must be greater than 0");
      }

      // Create a new transaction
      const newTransaction: Transaction = {
        id: Math.floor(Math.random() * 10000000).toString(),
        type: 'deposit',
        amount: amount,
        cryptocurrency: 'ETH',
        status: 'completed',
        timestamp: new Date().toISOString(),
        hash: `0x${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`,
        from: bankDetails?.accountNumber || '',
        to: generateRandomAddress('ETH'),
        value: amount
      };

      setTransactions(prev => [newTransaction, ...prev]);

      toast({
        title: "Deposit Initiated",
        description: `Please transfer $${amount} to the provided bank account with your reference code.`,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Deposit Failed",
        description: error instanceof Error ? error.message : "An unknown error occurred",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const initiateWithdrawal = async (walletType: string, amount: number, address: string) => {
    setIsLoading(true);

    try {
      if (amount <= 0) {
        throw new Error("Amount must be greater than 0");
      }

      // Find the wallet and chain type
      const walletInfo = wallets.find(w => {
        if (walletType === 'BTC') return parseFloat(w.bitcoin.balance) >= amount;
        if (walletType === 'ETH') return parseFloat(w.ethereum.balance) >= amount;
        if (walletType === 'TRX') return parseFloat(w.tron.balance) >= amount;
        return false;
      });

      if (!walletInfo) {
        throw new Error("Insufficient balance");
      }

      // Create a new transaction
      const newTransaction: Transaction = {
        id: Math.floor(Math.random() * 10000000).toString(),
        type: 'withdrawal',
        amount: amount,
        cryptocurrency: walletType,
        status: 'completed',
        timestamp: new Date().toISOString(),
        hash: `0x${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`,
        from: walletType === 'BTC' ? walletInfo.bitcoin.address :
          walletType === 'ETH' ? walletInfo.ethereum.address :
            walletInfo.tron.address,
        to: address,
        value: amount
      };

      setTransactions(prev => [newTransaction, ...prev]);

      // Update wallet balance
      setWallets(current =>
        current.map(w => {
          if (w.walletGroupId === walletInfo.walletGroupId) {
            if (walletType === 'BTC') {
              return {
                ...w,
                bitcoin: {
                  ...w.bitcoin,
                  balance: (parseFloat(w.bitcoin.balance) - amount).toString()
                }
              };
            } else if (walletType === 'ETH') {
              return {
                ...w,
                ethereum: {
                  ...w.ethereum,
                  balance: (parseFloat(w.ethereum.balance) - amount).toString()
                }
              };
            } else {
              return {
                ...w,
                tron: {
                  ...w.tron,
                  balance: (parseFloat(w.tron.balance) - amount).toString()
                }
              };
            }
          }
          return w;
        })
      );

      toast({
        title: "Withdrawal Initiated",
        description: `Your withdrawal of ${amount} ${walletType} is being processed.`,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Withdrawal Failed",
        description: error instanceof Error ? error.message : "An unknown error occurred",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const createWallet = async (newWallet: NewWallet) => {
    setIsLoading(true);
    try {
      setWallets(prev => [...prev, newWallet]);
      toast({
        title: "Wallet Created",
        description: `Successfully created wallet for ${newWallet.accountName}`,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Wallet Creation Failed",
        description: error instanceof Error ? error.message : "An unknown error occurred",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const importWallet = async (
    address: string,
    accountName: string,
    addressType: 'BTC' | 'ETH' | 'TRX',
    balance: string
  ): Promise<void> => {
    setIsLoading(true);

    try {
      if (!user) throw new Error("User must be logged in to import a wallet");

      // Create a new wallet data structure
      const newWalletData: ImportWalletData = {
        accountName,
        walletGroupId: `import-${Date.now()}`,
        wallets: {
          bitcoin: {
            address: "",
            addressType: "bitcoin",
            balance: 0,
            lastUpdated: new Date().toISOString()
          },
          ethereum: {
            address: "",
            addressType: "ethereum",
            balance: 0,
            lastUpdated: new Date().toISOString()
          },
          tron: {
            address: "",
            addressType: "tron",
            balance: 0,
            lastUpdated: new Date().toISOString()
          }
        }
      };

      // Set the address and balance for the specific wallet type
      switch (addressType) {
        case 'BTC':
          newWalletData.wallets.bitcoin = {
            address,
            addressType: "bitcoin",
            balance: parseFloat(balance) || 0,
            lastUpdated: new Date().toISOString()
          };
          break;
        case 'ETH':
          newWalletData.wallets.ethereum = {
            address,
            addressType: "ethereum",
            balance: parseFloat(balance) || 0,
            lastUpdated: new Date().toISOString()
          };
          break;
        case 'TRX':
          newWalletData.wallets.tron = {
            address,
            addressType: "tron",
            balance: parseFloat(balance) || 0,
            lastUpdated: new Date().toISOString()
          };
          break;
      }

      // Transform to NewWallet format
      const transformedWallet: NewWallet = {
        accountName: newWalletData.accountName,
        walletGroupId: newWalletData.walletGroupId,
        bitcoin: {
          address: newWalletData.wallets.bitcoin.address || "",
          addressType: newWalletData.wallets.bitcoin.addressType || "",
          balance: newWalletData.wallets.bitcoin.balance.toString() || "0"
        },
        ethereum: {
          address: newWalletData.wallets.ethereum.address || "",
          addressType: newWalletData.wallets.ethereum.addressType || "",
          balance: newWalletData.wallets.ethereum.balance.toString() || "0"
        },
        tron: {
          address: newWalletData.wallets.tron.address || "",
          addressType: newWalletData.wallets.tron.addressType || "",
          balance: newWalletData.wallets.tron.balance.toString() || "0"
        }
      };

      // Update the imported wallets state
      setImportedWallet(prev => [...prev, {
        id: `${addressType.toLowerCase()}-${Date.now()}`,
        type: addressType,
        name: accountName,
        address: address,
        balance: parseFloat(balance) || 0,
        usdValue: 0
      }]);

      // Update the main wallets state
      setWallets(prev => [...prev, transformedWallet]);

      // Store in localStorage
      try {
        const savedWallets = localStorage.getItem('wallets');
        const currentWallets = savedWallets ? JSON.parse(savedWallets) : [];
        localStorage.setItem('wallets', JSON.stringify([...currentWallets, transformedWallet]));
      } catch (storageError) {
        console.warn('Failed to store imported wallet in localStorage:', storageError);
      }

      // Clear the import wallet from localStorage
      localStorage.removeItem("importwallet");

      // Refresh wallet data
      await refreshWallets();

      toast({
        title: "Wallet Imported Successfully",
        description: `Successfully imported ${addressType} wallet for ${accountName}`,
      });

    } catch (error) {
      console.error('Error importing wallet:', error);
      toast({
        variant: "destructive",
        title: "Wallet Import Failed",
        description: error instanceof Error ? error.message : "An error occurred while importing the wallet",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getAllWallets = async (newWallet: NewWallet) => {
    setIsLoading(true);
    try {
      setWallets(prev => [newWallet]);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Wallet Creation Failed",
        description: error instanceof Error ? error.message : "An unknown error occurred",
      });
    } finally {
      setIsLoading(false);
    }
  }

  const setAllWallets = async (walletsArray: WalletData[]): Promise<void> => {
    if (!Array.isArray(walletsArray)) {
      throw new Error('Invalid wallets data: expected an array');
    }

    setIsLoading(true);
    try {
      // Validate the input data
      const validWallets = walletsArray.filter(wallet => {
        // Basic validation
        if (!wallet ||
          typeof wallet !== 'object' ||
          !wallet.walletGroupId ||
          !wallet.accountName ||
          !wallet.wallets ||
          typeof wallet.wallets !== 'object') {
          return false;
        }

        // Check if at least one wallet type exists and has valid data
        const hasBitcoin = wallet.wallets.bitcoin &&
          typeof wallet.wallets.bitcoin === 'object' &&
          typeof wallet.wallets.bitcoin.address === 'string' &&
          typeof wallet.wallets.bitcoin.addressType === 'string' &&
          typeof wallet.wallets.bitcoin.balance === 'number';

        const hasEthereum = wallet.wallets.ethereum &&
          typeof wallet.wallets.ethereum === 'object' &&
          typeof wallet.wallets.ethereum.address === 'string' &&
          typeof wallet.wallets.ethereum.addressType === 'string' &&
          typeof wallet.wallets.ethereum.balance === 'number';

        const hasTron = wallet.wallets.tron &&
          typeof wallet.wallets.tron === 'object' &&
          typeof wallet.wallets.tron.address === 'string' &&
          typeof wallet.wallets.tron.addressType === 'string' &&
          typeof wallet.wallets.tron.balance === 'number';

        // Return true if at least one wallet type is valid
        return hasBitcoin || hasEthereum || hasTron;
      });

      if (validWallets.length === 0) {
        console.warn('No valid wallets found in the input data');
        setWallets([]);
        return;
      }

      // Transform the wallets to NewWallet format
      const transformedWallets: NewWallet[] = validWallets.map(wallet => ({
        accountName: wallet.accountName,
        walletGroupId: wallet.walletGroupId,
        bitcoin: {
          address: wallet.wallets.bitcoin?.address || "",
          addressType: wallet.wallets.bitcoin?.addressType || "",
          balance: (wallet.wallets.bitcoin?.balance || 0).toString()
        },
        ethereum: {
          address: wallet.wallets.ethereum?.address || "",
          addressType: wallet.wallets.ethereum?.addressType || "",
          balance: (wallet.wallets.ethereum?.balance || 0).toString()
        },
        tron: {
          address: wallet.wallets.tron?.address || "",
          addressType: wallet.wallets.tron?.addressType || "",
          balance: (wallet.wallets.tron?.balance || 0).toString()
        }
      }));

      // Update the state
      setWallets(transformedWallets);

      // Store in localStorage for persistence
      try {
        localStorage.setItem('wallets', JSON.stringify(transformedWallets));
      } catch (storageError) {
        console.warn('Failed to store wallets in localStorage:', storageError);
      }

      // Refresh wallet data to ensure we have the latest balances
      await refreshWallets();

    } catch (error) {
      console.error('Error setting wallets:', error);
      toast({
        variant: "destructive",
        title: "Failed to Load Wallets",
        description: error instanceof Error ? error.message : "An error occurred while loading wallets",
      });
      // Reset to empty state on error
      setWallets([]);
    } finally {
      setIsLoading(false);
    }
  };

  const updateTwoWallets = async (sendAddress: string, receiveAddress: string, amount: number): Promise<void> => {
    setIsLoading(true);
    try {
      // Validate input
      if (amount <= 0) {
        throw new Error("Amount must be greater than 0");
      }

      // Find sender and receiver wallets
      const senderWallet = wallets.find(w =>
        w.bitcoin.address === sendAddress ||
        w.ethereum.address === sendAddress ||
        w.tron.address === sendAddress
      );

      const receiverWallet = wallets.find(w =>
        w.bitcoin.address === receiveAddress ||
        w.ethereum.address === receiveAddress ||
        w.tron.address === receiveAddress
      );

      if (!senderWallet || !receiverWallet) {
        throw new Error("Could not find sender or receiver wallet");
      }

      // Determine chain types for both wallets
      let senderChainType: 'bitcoin' | 'ethereum' | 'tron';
      let senderBalance: number;

      if (senderWallet.bitcoin.address === sendAddress) {
        senderChainType = 'bitcoin';
        senderBalance = parseFloat(senderWallet.bitcoin.balance);
      } else if (senderWallet.ethereum.address === sendAddress) {
        senderChainType = 'ethereum';
        senderBalance = parseFloat(senderWallet.ethereum.balance);
      } else {
        senderChainType = 'tron';
        senderBalance = parseFloat(senderWallet.tron.balance);
      }

      let receiverChainType: 'bitcoin' | 'ethereum' | 'tron';
      if (receiverWallet.bitcoin.address === receiveAddress) receiverChainType = 'bitcoin';
      else if (receiverWallet.ethereum.address === receiveAddress) receiverChainType = 'ethereum';
      else receiverChainType = 'tron';

      // Check if sender has sufficient balance
      if (senderBalance < amount) {
        throw new Error("Insufficient balance for transfer");
      }

      // Create a new transaction record
      const newTransaction: Transaction = {
        id: Math.floor(Math.random() * 10000000).toString(),
        type: 'transfer',
        amount: amount,
        cryptocurrency: senderChainType === 'bitcoin' ? 'BTC' : senderChainType === 'ethereum' ? 'ETH' : 'TRX',
        status: 'completed',
        timestamp: new Date().toISOString(),
        hash: `0x${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`,
        from: sendAddress,
        to: receiveAddress,
        value: amount
      };

      // Update wallet balances
      const updatedWallets = wallets.map(w => {
        if (w.walletGroupId === senderWallet.walletGroupId) {
          return {
            ...w,
            [senderChainType]: {
              ...w[senderChainType],
              balance: (parseFloat(w[senderChainType].balance) - amount).toString()
            }
          };
        }
        if (w.walletGroupId === receiverWallet.walletGroupId) {
          return {
            ...w,
            [receiverChainType]: {
              ...w[receiverChainType],
              balance: (parseFloat(w[receiverChainType].balance) + amount).toString()
            }
          };
        }
        console.log(w);
        return w;
      });

      window.location.href = "/wallets/allWallets"

      // Update state and localStorage
      setWallets(updatedWallets);
      setTransactions(prev => [newTransaction, ...prev]);

      try {
        localStorage.setItem('wallets', JSON.stringify(updatedWallets));
      } catch (storageError) {
        console.warn('Failed to update localStorage:', storageError);
      }

      toast({
        title: "Transfer Successful",
        description: `Successfully transferred ${amount} from ${senderWallet.accountName} to ${receiverWallet.accountName}`,
      });

      // Refresh wallet data
      await refreshWallets();

    } catch (error) {
      toast({
        variant: "destructive",
        title: "Transfer Failed",
        description: error instanceof Error ? error.message : "An unknown error occurred during transfer",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const initiateSwap = async (fromWalletType: string, toWalletType: string, amount: number) => {
    setIsLoading(true);

    try {
      if (amount <= 0) {
        throw new Error("Amount must be greater than 0");
      }

      // Find source and destination wallets
      const fromWallet = wallets.find(w => {
        if (fromWalletType === 'BTC') return parseFloat(w.bitcoin.balance) >= amount;
        if (fromWalletType === 'ETH') return parseFloat(w.ethereum.balance) >= amount;
        if (fromWalletType === 'TRX') return parseFloat(w.tron.balance) >= amount;
        return false;
      });

      const toWallet = wallets.find(w => {
        if (toWalletType === 'BTC') return true;
        if (toWalletType === 'ETH') return true;
        if (toWalletType === 'TRX') return true;
        return false;
      });

      if (!fromWallet || !toWallet) {
        throw new Error("Both source and destination wallets must exist");
      }

      // Mock exchange rates
      const rates = {
        BTC: 55000,
        ETH: 3000,
        TRX: 1.0
      };

      const fromValueUSD = amount * rates[fromWalletType as keyof typeof rates];
      const toAmount = fromValueUSD / rates[toWalletType as keyof typeof rates];

      // Create a new transaction
      const newTransaction: Transaction = {
        id: Math.floor(Math.random() * 10000000).toString(),
        type: 'swap',
        amount: amount,
        cryptocurrency: fromWalletType,
        status: 'completed',
        timestamp: new Date().toISOString(),
        hash: `0x${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`,
        from: fromWalletType === 'BTC' ? fromWallet.bitcoin.address :
          fromWalletType === 'ETH' ? fromWallet.ethereum.address :
            fromWallet.tron.address,
        to: toWalletType === 'BTC' ? toWallet.bitcoin.address :
          toWalletType === 'ETH' ? toWallet.ethereum.address :
            toWallet.tron.address,
        value: amount
      };

      setTransactions(prev => [newTransaction, ...prev]);

      // Update wallet balances
      setWallets(current =>
        current.map(w => {
          if (w.walletGroupId === fromWallet.walletGroupId) {
            if (fromWalletType === 'BTC') {
              return {
                ...w,
                bitcoin: {
                  ...w.bitcoin,
                  balance: (parseFloat(w.bitcoin.balance) - amount).toString()
                }
              };
            } else if (fromWalletType === 'ETH') {
              return {
                ...w,
                ethereum: {
                  ...w.ethereum,
                  balance: (parseFloat(w.ethereum.balance) - amount).toString()
                }
              };
            } else {
              return {
                ...w,
                tron: {
                  ...w.tron,
                  balance: (parseFloat(w.tron.balance) - amount).toString()
                }
              };
            }
          }
          if (w.walletGroupId === toWallet.walletGroupId) {
            if (toWalletType === 'BTC') {
              return {
                ...w,
                bitcoin: {
                  ...w.bitcoin,
                  balance: (parseFloat(w.bitcoin.balance) + toAmount).toString()
                }
              };
            } else if (toWalletType === 'ETH') {
              return {
                ...w,
                ethereum: {
                  ...w.ethereum,
                  balance: (parseFloat(w.ethereum.balance) + toAmount).toString()
                }
              };
            } else {
              return {
                ...w,
                tron: {
                  ...w.tron,
                  balance: (parseFloat(w.tron.balance) + toAmount).toString()
                }
              };
            }
          }
          return w;
        })
      );

      toast({
        title: "Swap Completed",
        description: `Successfully swapped ${amount} ${fromWalletType} to ${toAmount.toFixed(6)} ${toWalletType}.`,
      });

      refreshWallets();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Swap Failed",
        description: error instanceof Error ? error.message : "An unknown error occurred",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const buyToken = async (walletType: string, amount: number) => {
    setIsLoading(true);

    try {
      if (amount <= 0) {
        throw new Error("Amount must be greater than 0");
      }

      // Find the wallet to buy tokens for
      const wallet = wallets.find(w => {
        if (walletType === 'BTC') return true;
        if (walletType === 'ETH') return true;
        if (walletType === 'TRX') return true;
        return false;
      });

      if (!wallet) {
        throw new Error(`No ${walletType} wallet found`);
      }

      // Create a new transaction
      const newTransaction: Transaction = {
        id: Math.floor(Math.random() * 10000000).toString(),
        type: 'purchase',
        amount: amount,
        cryptocurrency: walletType,
        status: 'completed',
        timestamp: new Date().toISOString(),
        hash: `0x${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`,
        from: 'exchange',
        to: walletType === 'BTC' ? wallet.bitcoin.address :
          walletType === 'ETH' ? wallet.ethereum.address :
            wallet.tron.address,
        value: amount
      };

      setTransactions(prev => [newTransaction, ...prev]);

      // Update wallet balance
      setWallets(current =>
        current.map(w => {
          if (w.walletGroupId === wallet.walletGroupId) {
            if (walletType === 'BTC') {
              return {
                ...w,
                bitcoin: {
                  ...w.bitcoin,
                  balance: (parseFloat(w.bitcoin.balance) + amount).toString()
                }
              };
            } else if (walletType === 'ETH') {
              return {
                ...w,
                ethereum: {
                  ...w.ethereum,
                  balance: (parseFloat(w.ethereum.balance) + amount).toString()
                }
              };
            } else {
              return {
                ...w,
                tron: {
                  ...w.tron,
                  balance: (parseFloat(w.tron.balance) + amount).toString()
                }
              };
            }
          }
          return w;
        })
      );

      toast({
        title: "Purchase Completed",
        description: `Successfully bought ${amount} ${walletType}.`,
      });

      refreshWallets();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Purchase Failed",
        description: error instanceof Error ? error.message : "An unknown error occurred",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const deleteWallet = async (walletId: string): Promise<void> => {
    setIsLoading(true);
    try {
      // Check if it's an imported wallet
      const walletsIndex = wallets.findIndex(w => w.walletGroupId === walletId);
      if (walletsIndex !== -1) {
        // Delete from imported wallets
        setWallets(prev => prev.filter(w => w.walletGroupId !== walletId));
        toast({
          title: "Wallet Deleted",
          description: "Successfully deleted imported wallet",
        });
        return;
      }

      // For regular wallets, we need to parse the walletId to get the walletGroupId
      // Format is typically: "walletGroupId-type" or "walletGroupId"
      const walletGroupId = walletId.split('-')[0];

      // Find the wallet to delete
      const walletToDelete = wallets.find(w => w.walletGroupId === walletGroupId);
      if (!walletToDelete) {
        throw new Error("Wallet not found");
      }

      // Remove the wallet from the state
      setWallets(prev => prev.filter(w => w.walletGroupId !== walletGroupId));

      // Update localStorage
      try {
        const savedWallets = localStorage.getItem('wallets');
        if (savedWallets) {
          const currentWallets = JSON.parse(savedWallets);
          const updatedWallets = currentWallets.filter((w: NewWallet) => w.walletGroupId !== walletGroupId);
          localStorage.setItem('wallets', JSON.stringify(updatedWallets));
        }
      } catch (storageError) {
        console.warn('Failed to update localStorage after wallet deletion:', storageError);
      }

      toast({
        title: "Wallet Deleted",
        description: `Successfully deleted wallet for ${walletToDelete.accountName}`,
      });

      // Refresh wallet data
      await refreshWallets();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Delete Failed",
        description: error instanceof Error ? error.message : "An unknown error occurred while deleting the wallet",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const updateWallet = async (walletId: string, newWalletName: string): Promise<void> => {
    setIsLoading(true);
    try {
      const walletGroupId = walletId;

      // Find the wallet to update
      const walletToUpdate = wallets.find(w => w.walletGroupId === walletGroupId);
      if (!walletToUpdate) {
        throw new Error("Wallet not found");
      }

      // Update the wallet name
      setWallets(current =>
        current.map(w => {
          if (w.walletGroupId === walletGroupId) {
            return {
              ...w,
              accountName: newWalletName
            };
          }
          return w;
        })
      );

      // Update localStorage
      try {
        const savedWallets = localStorage.getItem('wallets');
        if (savedWallets) {
          const currentWallets = JSON.parse(savedWallets);
          const updatedWallets = currentWallets.map((w: NewWallet) =>
            w.walletGroupId === walletGroupId ? { ...w, accountName: newWalletName } : w
          );
          localStorage.setItem('wallets', JSON.stringify(updatedWallets));
        }
      } catch (storageError) {
        console.warn('Failed to update localStorage after wallet name update:', storageError);
      }

      // Refresh wallet data
      await refreshWallets();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: error instanceof Error ? error.message : "An unknown error occurred while updating the wallet",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getAllAccounts = async () => {
    setIsLoading(true);
    try {
      // Combine regular wallets and imported wallets
      const allWallets: Wallet[] = [];

      // Add regular wallets
      wallets.forEach(wallet => {
        if (wallet.bitcoin?.address) {
          allWallets.push({
            id: `${wallet.walletGroupId}-btc`,
            type: 'BTC',
            name: wallet.accountName,
            address: wallet.bitcoin.address,
            balance: parseFloat(wallet.bitcoin.balance || '0'),
            usdValue: parseFloat(wallet.bitcoin.balance || '0') * 55000
          });
        }
        if (wallet.ethereum?.address) {
          allWallets.push({
            id: `${wallet.walletGroupId}-eth`,
            type: 'ETH',
            name: wallet.accountName,
            address: wallet.ethereum.address,
            balance: parseFloat(wallet.ethereum.balance || '0'),
            usdValue: parseFloat(wallet.ethereum.balance || '0') * 3000
          });
        }
        if (wallet.tron?.address) {
          allWallets.push({
            id: `${wallet.walletGroupId}-trx`,
            type: 'TRX',
            name: wallet.accountName,
            address: wallet.tron.address,
            balance: parseFloat(wallet.tron.balance || '0'),
            usdValue: parseFloat(wallet.tron.balance || '0') * 1.0
          });
        }
      });

      // Add imported wallets
      importedWallets.forEach(wallet => {
        allWallets.push({
          ...wallet,
          id: `${wallet.type.toLowerCase()}-${Date.now()}-${Math.random()}`
        });
      });

      // Group wallets by account name
      const accountGroups: { [key: string]: Wallet[] } = {};
      allWallets.forEach(wallet => {
        if (!accountGroups[wallet.name]) {
          accountGroups[wallet.name] = [];
        }
        accountGroups[wallet.name].push(wallet);
      });

      // Convert to array format and calculate total balance per account
      const accounts = Object.entries(accountGroups).map(([accountName, walletGroup]) => {
        const totalBalanceUSD = walletGroup.reduce((sum, wallet) => sum + wallet.usdValue, 0);

        return {
          accountName,
          wallets: walletGroup.map(wallet => ({
            type: wallet.type as 'BTC' | 'ETH' | 'TRX',
            address: wallet.address,
            balance: wallet.balance,
            usdValue: wallet.usdValue
          })),
          totalBalanceUSD
        };
      });

      return accounts;
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Failed to get accounts",
        description: error instanceof Error ? error.message : "An unknown error occurred",
      });
      return [];
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <WalletContext.Provider
      value={{
        wallets,
        importedWallets,
        bankDetails,
        transactions,
        isLoading,
        totalBalanceUSD,
        initiateDeposit,
        initiateWithdrawal,
        refreshWallets,
        createWallet,
        importWallet,
        getAllWallets,
        setAllWallets,
        updateTwoWallets,
        initiateSwap,
        buyToken,
        deleteWallet,
        updateWallet,
        getAllAccounts
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
};