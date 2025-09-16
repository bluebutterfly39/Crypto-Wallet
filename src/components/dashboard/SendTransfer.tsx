import React, { useState } from 'react';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useWallet } from '@/context/WalletContext';
import { toast } from 'sonner';
import { Transfer } from '@/api/wallet/wallet';
import { Wallet } from '@/types';

interface TransferDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    fromWallet: Wallet;
    availableWallets: Wallet[];
}

const TransferDialog: React.FC<TransferDialogProps> = ({ open, onOpenChange, fromWallet, availableWallets }) => {
    const [amount, setAmount] = useState<string>('100');
    const { updateTwoWallets } = useWallet();
    const [isReceiveAddress, setIsReceiveAddress] = useState<string>("");
    const [isLoadings, setIsLoading] = useState<boolean>(false);

    const handleTransfer = async () => {
        setIsLoading(true);

        let walletType = "";
        if (fromWallet.type === "BTC") walletType = "bitcoin";
        else if (fromWallet.type === "ETH") walletType = "ethereum";
        else walletType = "tron";

        if (isReceiveAddress === "") {
            toast.error("Error! Please input receive address");
            setIsLoading(false);
            return;
        } else if (amount === "0" || amount === "") {
            toast.error("Error! Please input amount");
            setIsLoading(false);
            return;
        } else {
            try {
                const response = await Transfer(fromWallet.address, isReceiveAddress, amount, walletType);
                if (response.success === true) {
                    updateTwoWallets(fromWallet.address, isReceiveAddress, Number(amount));
                    onOpenChange(false);
                }
            } catch (error) {
                console.error("Transfer error ", error);
            } finally {
                setIsLoading(false);
            }
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px] bg-card border-border">
                <DialogHeader>
                    <DialogTitle>Transfer</DialogTitle>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="amount">Receive Address</Label>
                        <Input
                            id="amount"
                            type="text"
                            value={isReceiveAddress}
                            onChange={(e) => setIsReceiveAddress(e.target.value)}
                            className="bg-secondary/50"
                            placeholder={`Enter ${fromWallet.type} address`}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="amount">Amount ({fromWallet.type})</Label>
                        <Input
                            id="amount"
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            min="0.00000001"
                            step="0.00000001"
                            max={fromWallet.balance.toString()}
                            className="bg-secondary/50"
                        />
                        <div className="text-xs text-muted-foreground">
                            Available: {fromWallet.balance} {fromWallet.type}
                        </div>
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button
                        onClick={handleTransfer}
                        disabled={
                            isLoadings ||
                            !amount ||
                            parseFloat(amount) <= 0 ||
                            parseFloat(amount) > fromWallet.balance ||
                            !isReceiveAddress
                        }
                        className="gradient-bg"
                    >
                        {isLoadings ? "Processing..." : "Transfer"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default TransferDialog;