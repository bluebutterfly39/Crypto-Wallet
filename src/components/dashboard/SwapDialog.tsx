import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useWallet } from '@/context/WalletContext';
import { ArrowUpDown, CircleDot, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { Wallet } from '@/types';
import Ethereum from '@/assets/ethereum.png';
import Bitcoin from '@/assets/bitcoin.png';
import Tron from '@/assets/tron.png';

interface SwapDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    fromWallet?: Wallet;
    availableWallets?: Wallet[];
}

const SwapDialog: React.FC<SwapDialogProps> = ({ 
    open, 
    onOpenChange, 
    fromWallet,
    availableWallets = [] 
}) => {
    const [fromToken, setFromToken] = useState<Wallet | undefined>(fromWallet);
    const [toToken, setToToken] = useState<Wallet | undefined>();
    const [amount, setAmount] = useState<string>('');
    const [estimatedAmount, setEstimatedAmount] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);

    // Reset state when dialog opens/closes
    useEffect(() => {
        if (open) {
            setFromToken(fromWallet);
            setToToken(undefined);
            setAmount('');
            setEstimatedAmount('');
        }
    }, [open, fromWallet]);

    // Calculate estimated amount when from token, to token, or amount changes
    useEffect(() => {
        if (fromToken && toToken && amount && !isNaN(parseFloat(amount))) {
            // This is a placeholder calculation - in a real app, you would use actual exchange rates
            const rate = getExchangeRate(fromToken.type, toToken.type);
            const estimated = (parseFloat(amount) * rate).toFixed(8);
            setEstimatedAmount(estimated);
        } else {
            setEstimatedAmount('');
        }
    }, [fromToken, toToken, amount]);

    const getExchangeRate = (fromType: string, toType: string): number => {
        // This is a placeholder - in a real app, you would fetch actual exchange rates
        const rates: { [key: string]: number } = {
            'BTC-ETH': 15.5,
            'ETH-BTC': 0.0645,
            'BTC-TRX': 1500,
            'TRX-BTC': 0.00067,
            'ETH-TRX': 96.77,
            'TRX-ETH': 0.0103,
        };
        return rates[`${fromType}-${toType}`] || 1;
    };

    const handleSwap = async () => {
        if (!fromToken || !toToken || !amount || !estimatedAmount) {
            toast.error('Please fill in all fields');
            return;
        }

        if (parseFloat(amount) <= 0 || parseFloat(amount) > fromToken.balance) {
            toast.error('Invalid amount');
            return;
        }

        setIsLoading(true);
        try {
            // This is where you would implement the actual swap logic
            // For now, we'll just simulate a delay
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            toast.success('Swap successful!');
            onOpenChange(false);
        } catch (error) {
            console.error('Swap error:', error);
            toast.error('Swap failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSwitchTokens = () => {
        setFromToken(toToken);
        setToToken(fromToken);
        setAmount(estimatedAmount);
        setEstimatedAmount(amount);
    };

    const getTokenIcon = (type: string) => {
        switch (type) {
            case 'ETH':
                return <img src={Ethereum} alt="Ethereum" className={`h-6 w-$6`} />;
            case 'BTC':
                return <img src={Bitcoin} alt="Bitcoin" className={`h-6 w-$6`} />;
            case 'TRX':
                return <img src={Tron} alt="Tron" className={`h-6 w-$6`} />;
            default:
                return <CircleDot className={`h-6 w-$6 text-gray-500`} />;
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px] bg-card border-border">
                <DialogHeader>
                    <DialogTitle>Swap Tokens</DialogTitle>
                    <DialogDescription>
                        Exchange your tokens instantly with the best rates
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                    {/* From Token Selection */}
                    <div className="space-y-2">
                        <Label>You Pay</Label>
                        <div className="flex gap-2">
                            <Select
                                value={fromToken?.type}
                                onValueChange={(value) => {
                                    const selected = availableWallets.find(w => w.type === value);
                                    setFromToken(selected);
                                }}
                            >
                                <SelectTrigger className="w-[120px] bg-secondary/50">
                                    <SelectValue placeholder="Select token">
                                        {fromToken && (
                                            <div className="flex items-center gap-2">
                                                <span>{getTokenIcon(fromToken.type)}</span>
                                                <span>{fromToken.type}</span>
                                            </div>
                                        )}
                                    </SelectValue>
                                </SelectTrigger>
                                <SelectContent>
                                    {availableWallets.map((wallet) => (
                                        <SelectItem 
                                            key={wallet.type} 
                                            value={wallet.type}
                                            disabled={wallet.type === toToken?.type}
                                        >
                                            <div className="flex items-center gap-2">
                                                <span>{getTokenIcon(wallet.type)}</span>
                                                <span>{wallet.type}</span>
                                                <span className="text-xs text-muted-foreground">
                                                    ({wallet.balance} available)
                                                </span>
                                            </div>
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Input
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="0.00"
                                min="0.00000001"
                                step="0.00000001"
                                max={fromToken?.balance.toString()}
                                className="flex-1 bg-secondary/50"
                            />
                        </div>
                        {fromToken && (
                            <div className="text-xs text-muted-foreground">
                                Available: {fromToken.balance} {fromToken.type}
                            </div>
                        )}
                    </div>

                    {/* Switch Tokens Button */}
                    <div className="flex justify-center">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={handleSwitchTokens}
                            disabled={!fromToken || !toToken}
                            className="rounded-full"
                        >
                            <ArrowUpDown className="h-4 w-4" />
                        </Button>
                    </div>

                    {/* To Token Selection */}
                    <div className="space-y-2">
                        <Label>You Receive</Label>
                        <div className="flex gap-2">
                            <Select
                                value={toToken?.type}
                                onValueChange={(value) => {
                                    const selected = availableWallets.find(w => w.type === value);
                                    setToToken(selected);
                                }}
                            >
                                <SelectTrigger className="w-[120px] bg-secondary/50">
                                    <SelectValue placeholder="Select token">
                                        {toToken && (
                                            <div className="flex items-center gap-2">
                                                <span>{getTokenIcon(toToken.type)}</span>
                                                <span>{toToken.type}</span>
                                            </div>
                                        )}
                                    </SelectValue>
                                </SelectTrigger>
                                <SelectContent>
                                    {availableWallets.map((wallet) => (
                                        <SelectItem 
                                            key={wallet.type} 
                                            value={wallet.type}
                                            disabled={wallet.type === fromToken?.type}
                                        >
                                            <div className="flex items-center gap-2">
                                                <span>{getTokenIcon(wallet.type)}</span>
                                                <span>{wallet.type}</span>
                                                <span className="text-xs text-muted-foreground">
                                                    ({wallet.balance} available)
                                                </span>
                                            </div>
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Input
                                type="text"
                                value={estimatedAmount}
                                readOnly
                                placeholder="0.00"
                                className="flex-1 bg-secondary/50"
                            />
                        </div>
                        {toToken && (
                            <div className="text-xs text-muted-foreground">
                                You will receive approximately {estimatedAmount} {toToken.type}
                            </div>
                        )}
                    </div>

                    {/* Exchange Rate Info */}
                    {fromToken && toToken && amount && (
                        <div className="rounded-lg bg-secondary/50 p-3 text-sm">
                            <div className="flex items-center justify-between">
                                <span>Exchange Rate</span>
                                <span>1 {fromToken.type} = {getExchangeRate(fromToken.type, toToken.type)} {toToken.type}</span>
                            </div>
                        </div>
                    )}
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSwap}
                        disabled={
                            isLoading ||
                            !fromToken ||
                            !toToken ||
                            !amount ||
                            parseFloat(amount) <= 0 ||
                            (fromToken && parseFloat(amount) > fromToken.balance)
                        }
                        className="gradient-bg"
                    >
                        {isLoading ? (
                            <>
                                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                                Processing...
                            </>
                        ) : (
                            'Swap'
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default SwapDialog;
