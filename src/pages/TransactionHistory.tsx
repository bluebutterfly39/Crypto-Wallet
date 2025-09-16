import { useState, useEffect, useMemo } from 'react';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ChevronLeft, ChevronRight
} from 'lucide-react';
import {
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell
} from '@/components/ui/table';
import { format } from "date-fns";
import { NewWallet, Transaction } from '@/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from 'sonner';
import { GetTransactionHistory } from '@/api/transaction/transaction';
import { GetAllWallets } from '@/api/wallet/wallet';
import { useWallet } from '@/context/WalletContext';
import React from 'react';

type WalletType = 'bitcoin' | 'ethereum' | 'tron';

// Create a separate component for wallet display to optimize rendering
const WalletDisplay: React.FC<{
  wallet: NewWallet;
  walletType: WalletType;
  isSelected?: boolean;
}> = React.memo(({ wallet, walletType, isSelected }) => {
  const address = wallet[walletType]?.address;
  const balance = wallet[walletType]?.balance;
  const formattedBalance = balance ? parseFloat(balance.toString()).toFixed(6) : '0';
  const name = wallet.accountName || 'Unnamed Wallet';

  return (
    <div className="flex flex-col gap-1 py-1">
      <div className="flex items-center justify-between">
        <span className="font-medium">{name}</span>
        <span className="text-sm font-mono">{formattedBalance} {walletType.toUpperCase()}</span>
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-xs font-mono text-muted-foreground">
          {address}
        </span>
      </div>
    </div>
  );
});

WalletDisplay.displayName = 'WalletDisplay';

const TransactionHistory: React.FC = () => {
  // State
  const [walletType, setWalletType] = useState<WalletType>('bitcoin');
  const [walletAddress, setWalletAddress] = useState<string>("");
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingWallets, setIsLoadingWallets] = useState(true);
  const itemsPerPage = 10;

  // Context
  const { setAllWallets, wallets } = useWallet();

  // Fetch wallets when component mounts and when walletType changes
  useEffect(() => {
    const fetchWallets = async () => {
      setIsLoadingWallets(true);
      try {
        const response = await GetAllWallets();
        if (response.success === true) {
          await setAllWallets(response.wallets);
        }
      } catch (error) {
        console.error("Error fetching wallets:", error);
        toast.error("Failed to fetch wallets");
      } finally {
        setIsLoadingWallets(false);
      }
    };

    fetchWallets();
  }, [walletType]);

  // Memoize filtered wallets to prevent recalculation
  const filteredWallets = useMemo(() => {
    if (!wallets?.length || !walletType) return [];
    return wallets.filter(wallet => Boolean(wallet[walletType]?.address));
  }, [wallets, walletType]);

  // Memoize current wallet to prevent recalculation
  const currentWallet = useMemo(() => {
    if (!filteredWallets.length) return null;
    return filteredWallets[0];
  }, [filteredWallets]);

  // Memoize current wallet address
  const currentWalletAddress = useMemo(() => {
    if (!currentWallet || !walletType) return '';
    return currentWallet[walletType]?.address || '';
  }, [currentWallet, walletType]);

  // Memoize wallet count
  const walletCount = useMemo(() => filteredWallets.length, [filteredWallets]);

  // Update wallet address when type changes
  useEffect(() => {
    if (currentWalletAddress) {
      setWalletAddress(currentWalletAddress);
    } else {
      setWalletAddress("");
    }
  }, [currentWalletAddress]);

  // Helper functions
  const getWalletName = (wallet: NewWallet): string => wallet.accountName || 'Unnamed Wallet';

  const getWalletBalance = (wallet: NewWallet): string => {
    if (!walletType || !wallet) return '0';
    return wallet[walletType]?.balance?.toString() || '0';
  };

  const formatDate = (date: Date) => format(new Date(date), 'MMM d, yyyy - h:mm a');

  const handleTransaction = async () => {
    if (!walletAddress) {
      toast.error("Please select a wallet address.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await GetTransactionHistory(walletAddress, walletType);
      setTransactions(Array.isArray(response.transactions) ? response.transactions : [response.transactions]);
    } catch (error) {
      console.error("Error fetching transaction history:", error);
      toast.error("Failed to fetch transaction history");
      setTransactions([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Pagination
  const totalPages = Math.ceil(transactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTransactions = transactions.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
      <Navbar />

      <div className="p-2 sm:p-4 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4">
            <h1 className="text-2xl sm:text-3xl font-bold">Transaction History</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card className="bg-card/80 w-full [background:linear-gradient(45deg,#172033,theme(colors.slate.800)_50%,#172033)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.slate.600/.48)_80%,_theme(colors.indigo.500)_86%,_theme(colors.indigo.300)_90%,_theme(colors.indigo.500)_94%,_theme(colors.slate.600/.48))_border-box] rounded-md border border-transparent animate-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Select Cryptocurrency</CardTitle>
              </CardHeader>
              <CardContent>
                <Select
                  value={walletType}
                  onValueChange={(value: WalletType) => setWalletType(value)}
                >
                  <SelectTrigger className="w-full h-12">
                    <SelectValue>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{walletType.toUpperCase()}</span>
                        {currentWalletAddress && (
                          <span className="text-xs text-muted-foreground">
                            ({walletCount} {walletCount === 1 ? 'wallet' : 'wallets'})
                          </span>
                        )}
                      </div>
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bitcoin">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">BTC</span>
                        <span className="text-muted-foreground">Bitcoin</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="ethereum">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">ETH</span>
                        <span className="text-muted-foreground">Ethereum</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="tron">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">TRX</span>
                        <span className="text-muted-foreground">Tron</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            <Card className="bg-card/80 w-full md:col-span-2 [background:linear-gradient(45deg,#172033,theme(colors.slate.800)_50%,#172033)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.slate.600/.48)_80%,_theme(colors.indigo.500)_86%,_theme(colors.indigo.300)_90%,_theme(colors.indigo.500)_94%,_theme(colors.slate.600/.48))_border-box] rounded-md border border-transparent animate-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Select Wallet</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Select
                    value={walletAddress}
                    onValueChange={setWalletAddress}
                    disabled={isLoadingWallets}
                  >
                    <SelectTrigger className="w-full h-12">
                      <SelectValue placeholder={
                        isLoadingWallets
                          ? "Loading wallets..."
                          : walletCount === 0
                            ? "No wallets available"
                            : "Select a wallet"
                      } />
                    </SelectTrigger>
                    <SelectContent>
                      {isLoadingWallets ? (
                        <SelectItem value="loading" disabled>
                          <div className="flex items-center justify-center py-2">
                            <span className="text-muted-foreground">Loading wallets...</span>
                          </div>
                        </SelectItem>
                      ) : filteredWallets.length === 0 ? (
                        <SelectItem value="no-wallets" disabled>
                          <div className="flex items-center justify-center py-4">
                            <span className="text-lg text-red-500 font-semibold">
                              No {walletType.toUpperCase()} wallets found!
                            </span>
                          </div>
                        </SelectItem>
                      ) : (
                        filteredWallets.map((wallet) => {
                          const address = wallet[walletType]?.address;
                          if (!address) return null;
                          return (
                            <SelectItem key={`${wallet.walletGroupId}-${walletType}`} value={address}>
                              <div className="flex flex-col gap-1">
                                <div className="flex items-center justify-between">
                                  <span className="font-medium">{wallet.accountName || 'Unnamed Wallet'}</span>
                                </div>
                                <div className="flex flex-col gap-0.5">
                                  <span className="text-xs font-mono text-muted-foreground">
                                    {address}
                                  </span>
                                </div>
                              </div>
                            </SelectItem>
                          );
                        })
                      )}
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 px-6"
                  onClick={handleTransaction}
                  disabled={isLoading || !walletAddress || isLoadingWallets || walletCount === 0}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <span className="animate-spin">⟳</span>
                      <span>Loading...</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span>View Transactions</span>
                    </div>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-card/80 w-full [background:linear-gradient(45deg,#172033,theme(colors.slate.800)_50%,#172033)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.slate.600/.48)_80%,_theme(colors.indigo.500)_86%,_theme(colors.indigo.300)_90%,_theme(colors.indigo.500)_94%,_theme(colors.slate.600/.48))_border-box] rounded-md border border-transparent animate-border">
            <CardHeader className="p-3 sm:p-4">
              <CardTitle className="flex flex-col sm:flex-row justify-between gap-2 sm:gap-0">
                <span>Transactions</span>
                <span className="text-muted-foreground text-sm font-normal">
                  {transactions.length} {transactions.length === 1 ? 'transaction' : 'transactions'}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 sm:p-4">
              {transactions.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No transactions found</p>
                </div>
              ) : (
                <div className="overflow-x-auto -mx-4 sm:mx-0">
                  <div className="min-w-full inline-block align-middle">
                    <div className="overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="whitespace-nowrap">#</TableHead>
                            <TableHead className="whitespace-nowrap">Send Address</TableHead>
                            <TableHead className="whitespace-nowrap">Receive Address</TableHead>
                            <TableHead className="whitespace-nowrap">Amount</TableHead>
                            <TableHead className="whitespace-nowrap">Date</TableHead>
                            <TableHead className="whitespace-nowrap">Hash</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {currentTransactions.map((tx, index) => (
                            <TableRow key={tx.hash || index}>
                              <TableCell className="whitespace-nowrap">{startIndex + index + 1}</TableCell>
                              <TableCell className="font-mono text-xs sm:text-sm whitespace-nowrap">
                                {tx.from ? `${tx.from.substring(0, 6)}...${tx.from.substring(tx.from.length - 4)}` : 'N/A'}
                              </TableCell>
                              <TableCell className="font-mono text-xs sm:text-sm whitespace-nowrap">
                                {tx.to ? `${tx.to.substring(0, 6)}...${tx.to.substring(tx.to.length - 4)}` : 'N/A'}
                              </TableCell>
                              <TableCell className="whitespace-nowrap">{tx.value || '0'}</TableCell>
                              <TableCell className="whitespace-nowrap text-xs sm:text-sm">
                                {tx.timestamp ? formatDate(new Date(tx.timestamp)) : 'N/A'}
                              </TableCell>
                              <TableCell className="font-mono text-xs sm:text-sm whitespace-nowrap">
                                {tx.hash ? `${tx.hash.substring(0, 6)}...${tx.hash.substring(tx.hash.length - 4)}` : 'N/A'}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                </div>
              )}
              {totalPages > 1 && (
                <div className="mt-4 px-4 sm:px-0">
                  <div className="flex flex-wrap justify-center items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="h-8 w-8 p-0"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <div className="flex flex-wrap items-center justify-center gap-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <Button
                          key={page}
                          variant={currentPage === page ? "default" : "outline"}
                          size="sm"
                          onClick={() => handlePageChange(page)}
                          className="h-8 w-8 p-0 text-xs sm:text-sm"
                        >
                          {page}
                        </Button>
                      ))}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="h-8 w-8 p-0"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TransactionHistory;
