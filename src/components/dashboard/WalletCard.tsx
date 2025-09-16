import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wallet as WalletType } from "@/types";
import {
  Send,
  QrCode,
  DollarSignIcon,
  LucideArrowRightLeft,
  Copy,
  Download,
  Upload,
  CircleDollarSign,
  CircleDot,
  CoinsIcon,
  UserCog,
  Trash2,
  MoreVertical,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import TransferDialog from "./SendTransfer";
import { useToast } from "@/components/ui/use-toast";
import SpotlightCard from "@/animation/SpotlightCard/SpotlightCard";
import SwapDialog from "./SwapDialog";
import Ethereum from "@/assets/ethereum.png";
import Bitcoin from "@/assets/bitcoin.png";
import Tron from "@/assets/tron.png";
import { ReceiveDialog } from "./ReceiveDialog";
import EditWalletDialog from "./EditWalletDialog";
import DeleteWalletDialog from "./DeleteWalletDialog";
import { useWallet } from "@/context/WalletContext";
import { DeleteWallet, UpdateWallet } from "@/api/wallet/wallet";

interface WalletCardProps {
  wallet: WalletType;
  onDepositClick: () => void;
  onWithdrawClick: () => void;
  onEditWallet?: (updatedWallet: WalletType) => void;
  onDeleteWallet?: (wallet: WalletType) => void;
  availableWallets?: WalletType[];
}

const WalletCard: React.FC<WalletCardProps> = ({
  wallet,
  onDepositClick,
  onWithdrawClick,
  availableWallets = [],
}): React.ReactElement => {
  const [selectedWallet, setSelectedWallet] = useState<WalletType>(wallet);
  const [isOpenTransferDialog, setIsOpenTransferDialog] =
    useState<boolean>(false);
  const [isOpenWalletSelect, setIsOpenWalletSelect] = useState<boolean>(false);
  const { toast } = useToast();
  const [isOpenSwapDialog, setIsOpenSwapDialog] = useState<boolean>(false);
  const [isOpenReceiveDialog, setIsOpenReceiveDialog] =
    useState<boolean>(false);
  const [isOpenActionsMenu, setIsOpenActionsMenu] = useState<boolean>(false);
  const [isOpenEditDialog, setIsOpenEditDialog] = useState<boolean>(false);
  const [isOpenDeleteDialog, setIsOpenDeleteDialog] = useState<boolean>(false);
  const { deleteWallet, updateWallet, wallets } = useWallet();

  const formattedBalance = isNaN(selectedWallet?.balance || 0)
    ? "0.00"
    : (selectedWallet?.balance || 0).toLocaleString(undefined, {
      maximumFractionDigits: selectedWallet?.type === "TRX" ? 2 : 8,
    });

  const formattedUsdValue = isNaN(selectedWallet?.usdValue || 0)
    ? "$0.00"
    : new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(selectedWallet?.usdValue || 0);

  const getChainIcon = (type: string, width: number, height: number) => {
    switch (type) {
      case "ETH":
        return (
          <img
            src={Ethereum}
            alt="Ethereum"
            className={`h-${height} w-${width}`}
          />
        );
      case "BTC":
        return (
          <img
            src={Bitcoin}
            alt="Bitcoin"
            className={`h-${height} w-${width}`}
          />
        );
      case "TRX":
        return (
          <img src={Tron} alt="Tron" className={`h-${height} w-${width}`} />
        );
      default:
        return <CircleDot className={`h-${height} w-${width} text-gray-500`} />;
    }
  };

  const shortenAddress = (address: string) => {
    if (!address) return "Invalid address";
    return `${address.substring(0, 4)}...${address.substring(
      address.length - 4
    )}`;
  };

  const truncateName = (name: string) => {
    if (!name) return "";
    return name.length > 5 ? `${name.substring(0, 5)}...` : name;
  };

  const copyAddress = (address: string) => {
    navigator.clipboard.writeText(address);
    toast({
      title: "Address Copied",
      description: "Wallet address has been copied to clipboard",
    });
  };

  const formatWalletOptionNode = (
    wallet: WalletType | undefined,
    onCopy?: (() => void) | null,
    highlight?: boolean
  ) => {
    if (!wallet) return null;

    return (
      <div
        className={`flex flex-row justify-start w-[150px] items-center gap-2 ${highlight ? "text-primary font-semibold" : ""
          }`}
      >
        {getChainIcon(wallet.type, 6, 6)}
        <div className="flex flex-row items-center gap-2">
          <span className="font-medium">{wallet.type}</span>
          <span
            className={`text-xs ${highlight ? "text-blue-500" : "text-muted-foreground"
              }`}
          >
            {shortenAddress(wallet.address)}
          </span>
        </div>
        {onCopy && (
          <span
            tabIndex={0}
            role="button"
            aria-label="Copy address"
            className="p-0 m-0 bg-transparent border-none outline-none cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onCopy();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                e.stopPropagation();
                onCopy();
              }
            }}
          >
            <Copy
              className={`h-4 w-4 cursor-pointer ${highlight ? "text-blue-500" : "text-muted-foreground"
                } hover:text-primary`}
            />
          </span>
        )}
      </div>
    );
  };

  const handleEditWallet = async (updatedWallet: WalletType) => {
    try {
      let walletID = updatedWallet.id;
      const response = await UpdateWallet(walletID, updatedWallet.name);
      if (response.success) {
        await updateWallet(walletID, updatedWallet.name);
        toast({
          title: "Success",
          description: "Wallet updated successfully",
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteWallet = async (walletToDelete: WalletType) => {
    try {
      let walletID = walletToDelete.id;
      await deleteWallet(walletID);

      const response = await DeleteWallet(walletID);
      if (response.success) {
        toast({
          title: "Success",
          description: "Wallet deleted successfully",
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  if (!selectedWallet) {
    return null;
  }

  return (
    <>
      <SpotlightCard
        className="custom-spotlight-card"
        spotlightColor="rgba(0, 229, 255, 0.1)"
      >
        <Card
          className={`${selectedWallet?.type?.toLowerCase() || "default"
            } bg-card [background:linear-gradient(45deg,#172033,theme(colors.slate.800)_50%,#172033)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.slate.600/.48)_80%,_theme(colors.indigo.500)_86%,_theme(colors.indigo.300)_90%,_theme(colors.indigo.500)_94%,_theme(colors.slate.600/.48))_border-box] rounded-md border border-transparent animate-border w-full max-w-[95vw] md:max-w-[90vw] lg:max-w-[800px] xl:max-w-[900px] mx-auto`}
        >
          <CardHeader className="pb-2 px-2 md:px-3">
            <div className="flex flex-col gap-3 md:gap-4">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center w-full gap-3 md:gap-4">
                <CardTitle className="flex flex-col gap-1 w-full md:w-[45%] lg:w-[40%]">
                  <div className="flex items-center gap-2">
                    {getChainIcon(selectedWallet.type, 10, 10)}
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="text-base sm:text-lg md:text-xl cursor-help">
                            {truncateName(selectedWallet.name)}
                          </span>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{selectedWallet.name}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </CardTitle>

                <div className="flex items-center gap-2 w-full md:w-auto">
                  <Popover
                    open={isOpenWalletSelect}
                    onOpenChange={setIsOpenWalletSelect}
                  >
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={isOpenWalletSelect}
                        className="w-full md:w-[180px] justify-between"
                      >
                        {formatWalletOptionNode(
                          selectedWallet,
                          selectedWallet.address
                            ? () => copyAddress(selectedWallet.address)
                            : null,
                          true
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[90vw] md:w-[180px] p-0">
                      <div className="flex flex-col">
                        {availableWallets.map((w) => (
                          <Button
                            key={`${w.type}-${w.address || "default"}`}
                            variant="ghost"
                            className="w-full justify-start py-2 px-3"
                            onClick={() => {
                              const [type, address] = `${w.type}-${w.address || "default"
                                }`.split("-");
                              const newWallet = availableWallets.find(
                                (w) => w.type === type && w.address === address
                              );
                              if (newWallet) {
                                setSelectedWallet(newWallet);
                                if (newWallet.address) {
                                  copyAddress(newWallet.address);
                                }
                              }
                              setIsOpenWalletSelect(false);
                            }}
                          >
                            {formatWalletOptionNode(
                              w,
                              w.address ? () => copyAddress(w.address) : null
                            )}
                          </Button>
                        ))}
                      </div>
                    </PopoverContent>
                  </Popover>

                  <Popover
                    open={isOpenActionsMenu}
                    onOpenChange={setIsOpenActionsMenu}
                  >
                    <PopoverTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 hover:bg-muted"
                      >
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[200px] p-0" align="end">
                      <div className="flex flex-col">
                        <Button
                          variant="ghost"
                          className="w-full justify-start px-3 py-2"
                          onClick={() => {
                            setIsOpenEditDialog(true);
                            setIsOpenActionsMenu(false);
                          }}
                        >
                          <UserCog className="h-4 w-4 mr-2" />
                          <span>Edit Account</span>
                        </Button>
                        <Button
                          variant="ghost"
                          className="w-full justify-start px-3 py-2 text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={() => {
                            setIsOpenDeleteDialog(true);
                            setIsOpenActionsMenu(false);
                          }}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          <span>Delete Account</span>
                        </Button>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="px-2 md:px-3">
            <div className="flex flex-col gap-3 md:gap-4">
              <div className="flex flex-col gap-1">
                <div className="text-lg sm:text-xl md:text-2xl font-bold">
                  {formattedBalance}
                </div>
                <div className="text-sm text-muted-foreground">
                  {formattedUsdValue}
                </div>
              </div>
              <div className="flex flex-col md:flex-row gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onDepositClick}
                  className="flex-1 py-2"
                >
                  <Download className="mr-2 h-4 w-4" /> Deposit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onWithdrawClick}
                  className="flex-1 py-2"
                >
                  <Upload className="mr-2 h-4 w-4" /> Withdraw
                </Button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => setIsOpenReceiveDialog(true)}
                >
                  <QrCode className="h-4 w-4" />
                  <span className="hidden md:inline">Receive</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsOpenTransferDialog(true)}
                  className="w-full"
                >
                  <Send className="h-4 w-4" />
                  <span className="hidden md:inline">Send</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => setIsOpenSwapDialog(true)}
                >
                  <LucideArrowRightLeft className="h-4 w-4" />
                  <span className="hidden md:inline">Swap</span>
                </Button>
                <Button variant="outline" size="sm" className="w-full">
                  <DollarSignIcon className="h-4 w-4" />
                  <span className="hidden md:inline">Buy</span>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </SpotlightCard>

      <TransferDialog
        open={isOpenTransferDialog}
        onOpenChange={setIsOpenTransferDialog}
        fromWallet={selectedWallet}
        availableWallets={availableWallets}
      />

      <SwapDialog
        open={isOpenSwapDialog}
        onOpenChange={setIsOpenSwapDialog}
        fromWallet={selectedWallet}
        availableWallets={availableWallets}
      />

      <ReceiveDialog
        isOpen={isOpenReceiveDialog}
        onClose={() => setIsOpenReceiveDialog(false)}
        walletAddress={selectedWallet.address}
      />

      <EditWalletDialog
        open={isOpenEditDialog}
        onOpenChange={setIsOpenEditDialog}
        wallet={selectedWallet}
        onSave={handleEditWallet}
      />

      <DeleteWalletDialog
        open={isOpenDeleteDialog}
        onOpenChange={setIsOpenDeleteDialog}
        wallet={selectedWallet}
        onConfirm={handleDeleteWallet}
      />
    </>
  );
};

export default WalletCard;
