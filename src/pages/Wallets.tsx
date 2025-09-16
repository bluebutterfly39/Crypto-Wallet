import React, { useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import { useWallet } from '@/context/WalletContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Wallet as WalletIcon, Plus, ArrowLeftRight, DownloadIcon, Copy, Bitcoin, Zap } from 'lucide-react';
import WalletCard from '@/components/dashboard/WalletCard';
import DepositDialog from '@/components/dashboard/DepositDialog';
import WithdrawDialog from '@/components/dashboard/WithdrawDialog';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { toast } from 'sonner';
import { CreateNewWallet, GetAllWallets, ImportWallet } from '@/api/wallet/wallet';
import { useParams } from 'react-router-dom';
import { Wallet, NewWallet } from '@/types';

const Wallets: React.FC = () => {
  const { wallets, importedWallets, createWallet, initiateSwap, importWallet, setAllWallets } = useWallet();
  const [isDepositOpen, setIsDepositOpen] = useState(false);
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
  const [selectedWalletType, setSelectedWalletType] = useState<string>('BTC');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newWalletName, setNewWalletName] = useState<string>("");
  const [isSwapOpen, setIsSwapOpen] = useState(false);
  const [swapFromWallet, setSwapFromWallet] = useState<string>("");
  const [swapToWallet, setSwapToWallet] = useState<string>("");
  const [swapAmount, setSwapAmount] = useState<number>(0);
  const [isImportWalletOpen, setIsImportWalletOpen] = useState<boolean>(false);
  const [isWalletName, setIsWalletName] = useState<string>("");
  const [isWalletPrivateKey, setIsWalletPrivateKey] = useState<string>("");
  const [iswalletType, setIsWalletType] = useState<string>("");
  const [isCheck, setIsCheck] = useState<boolean>(false);
  const { walletType } = useParams();
  const [selectedChains, setSelectedChains] = useState<{ [accountName: string]: string }>({});

  const handleDepositClick = () => {
    setIsDepositOpen(true);
  };

  const handleWithdrawClick = (walletType: string) => {
    setSelectedWalletType(walletType);
    setIsWithdrawOpen(true);
  };

  const handleCreateWallet = async () => {
    try {
      const response = await CreateNewWallet(newWalletName);
      if (response) {
        await createWallet(response.wallets);
        setIsCreateOpen(false);
        setNewWalletName("");
        setIsCheck(false);
      }
    } catch (error) {
      console.error("Error creating wallet:", error);
    }
  };

  const handleSwapSubmit = async () => {
    if (swapFromWallet === swapToWallet) {
      toast.error("Cannot swap to the same currency");
      return;
    }

    try {
      await initiateSwap(swapFromWallet, swapToWallet, swapAmount);
      setIsSwapOpen(false);
      setSwapAmount(0);
    } catch (error) {
      console.error("Error performing swap:", error);
    }
  };

  const handleImportWalletSubmit = async () => {
    if (isWalletName === "") {
      toast.error("Error! Please input your wallet name");
      return;
    } else if (isWalletPrivateKey === "") {
      toast.error("Error! Please input your wallet private key");
      return;
    } else if (iswalletType === "Select wallet type") {
      toast.error("Error! Please select wallet type");
      return;
    } else {
      let addressType = "";
      if (iswalletType === "BTC") addressType = "bitcoin";
      else if (iswalletType === "ETH") addressType = "ethereum";
      else if (iswalletType === "TRX") addressType = "tron";

      try {
        const response = await ImportWallet(isWalletPrivateKey, isWalletName, addressType);
        if (response.message === "Wallet imported successfully") {
          localStorage.setItem("importwallet", JSON.stringify(response.wallet));
          await importWallet(response.wallet.address, isWalletName, iswalletType as 'BTC' | 'ETH' | 'TRX', response.wallet.balance);
          setIsImportWalletOpen(false);
          setIsCheck(true);
        }
      } catch (error) {
        console.error("Error Import wallet: ", error);
      }
    }
  }

  useEffect(() => {
    const getFetchAllWallets = async () => {
      const response = await GetAllWallets();

      if (response.success === true) {
        localStorage.removeItem("wallet");
        localStorage.setItem("wallet", JSON.stringify(response));
        await setAllWallets(response.wallets);
      }
    };

    getFetchAllWallets();
  }, [walletType]);

  // Helper function to convert NewWallet to Wallet for display
  const convertNewWalletToWallet = (newWallet: NewWallet): Wallet[] => {
    if (!newWallet) return [];
    const wallets: Wallet[] = [];
    if (newWallet.bitcoin?.address) {
      wallets.push({
        id: `${newWallet.walletGroupId}`,
        type: 'BTC',
        name: newWallet.accountName || 'Bitcoin Wallet',
        address: newWallet.bitcoin.address,
        balance: parseFloat(newWallet.bitcoin.balance || '0'),
        usdValue: parseFloat(newWallet.bitcoin.balance || '0') * 55000
      });
    }
    if (newWallet.ethereum?.address) {
      wallets.push({
        id: `${newWallet.walletGroupId}`,
        type: 'ETH',
        name: newWallet.accountName || 'Ethereum Wallet',
        address: newWallet.ethereum.address,
        balance: parseFloat(newWallet.ethereum.balance || '0'),
        usdValue: parseFloat(newWallet.ethereum.balance || '0') * 3000
      });
    }
    if (newWallet.tron?.address) {
      wallets.push({
        id: `${newWallet.walletGroupId}`,
        type: 'TRX',
        name: newWallet.accountName || 'Tron Wallet',
        address: newWallet.tron.address,
        balance: parseFloat(newWallet.tron.balance || '0'),
        usdValue: parseFloat(newWallet.tron.balance || '0') * 1.0
      });
    }
    return wallets;
  };

  const getDisplayWallets = () => {
    if (!wallets) return [];
    const displayWallets = wallets.flatMap(convertNewWalletToWallet);
    if (!walletType || walletType === "allWallets") {
      return isCheck ? (importedWallets || []) : displayWallets;
    }
    if (isCheck) {
      return (importedWallets || []).filter(wallet => wallet.type === walletType.toUpperCase());
    }
    return displayWallets.filter(wallet => wallet.type === walletType.toUpperCase());
  };

  const getPageTitle = () => {
    if (!walletType || walletType === "allWallets") {
      return 'All Wallets';
    }
    return `${walletType.toUpperCase()} Wallets`;
  };

  // Group wallets by account name
  const groupWalletsByAccount = (wallets: Wallet[]) => {
    const groups: { [accountName: string]: Wallet[] } = {};
    wallets.forEach(wallet => {
      if (!groups[wallet.name]) groups[wallet.name] = [];
      groups[wallet.name].push(wallet);
    });
    return groups;
  };

  // Render grouped wallet cards
  const renderGroupedWalletGrid = (wallets: Wallet[]) => {
    const grouped = groupWalletsByAccount(wallets);

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 place-content-center place-items-center">
        {Object.entries(grouped).map(([accountName, walletGroup]) => {
          const selectedChain = selectedChains[accountName] || walletGroup[0].type;
          const selectedWallet = walletGroup.find(w => w.type === selectedChain);
          const displayWallet = selectedWallet || walletGroup[0];

          return (
            <WalletCard
              key={`${accountName}-${displayWallet.type}`}
              wallet={displayWallet}
              availableWallets={walletGroup}
              onDepositClick={handleDepositClick}
              onWithdrawClick={() => handleWithdrawClick(displayWallet.type)}
            />
          );
        })}
      </div>
    );
  };

  const renderEmptyState = () => (
    <Card className="text-center py-8 sm:py-12">
      <CardContent className="p-4 sm:p-6">
        <div className="flex flex-col items-center gap-3 sm:gap-4">
          <WalletIcon className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground" />
          <h3 className="text-lg sm:text-xl font-semibold">No wallets found</h3>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md">
            {walletType && walletType !== "allWallets"
              ? `You don't have any ${walletType.toUpperCase()} wallets yet.`
              : "You don't have any wallets yet. Create your first wallet to get started."}
          </p>
          <Button onClick={() => setIsCreateOpen(true)} className="mt-2">
            <Plus className="mr-2 h-4 w-4" /> Create New Account
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
      <Navbar />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold">
              {getPageTitle()}
            </h1>

            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <Dialog open={isImportWalletOpen} onOpenChange={setIsImportWalletOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full sm:w-auto [background:linear-gradient(45deg,#172033,theme(colors.slate.800)_50%,#172033)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.slate.600/.48)_80%,_theme(colors.indigo.500)_86%,_theme(colors.indigo.300)_90%,_theme(colors.indigo.500)_94%,_theme(colors.slate.600/.48))_border-box] rounded-md border border-transparent animate-border">
                    <DownloadIcon className="mr-2 h-4 w-4" /> Wallet Import
                  </Button>
                </DialogTrigger>
                <DialogContent className="w-[95vw] sm:w-[500px] max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Import Your Wallet</DialogTitle>
                  </DialogHeader>
                  <div className="py-4 space-y-4">
                    <Select value={iswalletType} onValueChange={setIsWalletType}>
                      <SelectTrigger id="walletType" className="w-full">
                        <SelectValue placeholder="Select wallet type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="BTC">Bitcoin (BTC)</SelectItem>
                        <SelectItem value="ETH">Ethereum (ETH)</SelectItem>
                        <SelectItem value="TRX">Tron (TRX)</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="space-y-2">
                      <label htmlFor="fromWallet" className="text-sm font-medium">Wallet Name</label>
                      <Input
                        id="amount"
                        type="text"
                        value={isWalletName}
                        onChange={(e) => setIsWalletName(e.target.value)}
                        className="bg-secondary/50"
                        placeholder='Input your wallet name'
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="toWallet" className="text-sm font-medium">Private key</label>
                      <Input
                        id="amount"
                        type="text"
                        value={isWalletPrivateKey}
                        onChange={(e) => setIsWalletPrivateKey(e.target.value)}
                        className="bg-secondary/50"
                        placeholder='Input your wallet private key'
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={handleImportWalletSubmit}>
                      <DownloadIcon className="mr-2 h-4 w-4" /> Import
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Dialog open={isSwapOpen} onOpenChange={setIsSwapOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full sm:w-auto [background:linear-gradient(45deg,#172033,theme(colors.slate.800)_50%,#172033)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.slate.600/.48)_80%,_theme(colors.indigo.500)_86%,_theme(colors.indigo.300)_90%,_theme(colors.indigo.500)_94%,_theme(colors.slate.600/.48))_border-box] rounded-md border border-transparent animate-border">
                    <ArrowLeftRight className="mr-2 h-4 w-4" /> Swap
                  </Button>
                </DialogTrigger>
                <DialogContent className="w-[95vw] sm:w-[500px] max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Swap Cryptocurrencies</DialogTitle>
                    <DialogDescription>
                      Exchange cryptocurrency from one wallet to another.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4 space-y-4">
                    <div className="space-y-2">
                      <label htmlFor="fromWallet" className="text-sm font-medium">From Wallet</label>
                      <Select value={swapFromWallet} onValueChange={setSwapFromWallet}>
                        <SelectTrigger id="fromWallet" className="w-full">
                          <SelectValue placeholder="Select wallet" />
                        </SelectTrigger>
                        <SelectContent>
                          {getDisplayWallets().map((wallet) => (
                            <SelectItem key={wallet.id} value={wallet.id}>
                              {wallet.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="amount" className="text-sm font-medium">Amount</label>
                      <Input
                        id="amount"
                        type="number"
                        step="0.00000001"
                        min="0"
                        value={swapAmount}
                        onChange={(e) => setSwapAmount(parseFloat(e.target.value) || 0)}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={handleSwapSubmit}>
                      <ArrowLeftRight className="mr-2 h-4 w-4" /> Swap
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                <DialogTrigger asChild>
                  <Button className="w-full sm:w-auto">
                    <Plus className="mr-2 h-4 w-4" /> Create New Account
                  </Button>
                </DialogTrigger>
                <DialogContent className="w-[95vw] sm:w-[500px] max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Create New Account</DialogTitle>
                    <DialogDescription>
                      Create a new account to store your cryptocurrencies.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4 space-y-4">
                    <div className="space-y-2">
                      <label htmlFor="walletName" className="text-sm font-medium">Account Name</label>
                      <Input
                        id="walletName"
                        type="text"
                        value={newWalletName}
                        onChange={(e) => setNewWalletName(e.target.value)}
                        className="bg-secondary/50"
                        placeholder="Enter wallet name"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={handleCreateWallet}>
                      <WalletIcon className="mr-2 h-4 w-4" /> Create Account
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Wallet Grid Section */}
          {(() => {
            const displayWallets = getDisplayWallets();
            return displayWallets.length > 0
              ? renderGroupedWalletGrid(displayWallets)
              : renderEmptyState();
          })()}

          <DepositDialog
            open={isDepositOpen}
            onOpenChange={setIsDepositOpen}
          />

          <WithdrawDialog
            open={isWithdrawOpen}
            onOpenChange={setIsWithdrawOpen}
            initialWalletType={selectedWalletType}
          />
        </div>
      </div>
    </div>
  );
};

export default Wallets;