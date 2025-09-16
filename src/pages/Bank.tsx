import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import AddBankDialog from '@/components/bank/AddBankDialog';
import WithdrawDialog from '@/components/bank/WithdrawDialog';
import { BankDetails } from '@/types';
import BankBalancesSection from '@/components/bank/BankBalancesSection';
import BankAccountsSection from '@/components/bank/BankAccountsSection';
import TransactionsSection from '@/components/bank/TransactionsSection';
import FadeContent from '@/animation/FadeContent/FadeContent';
import AnimatedContent from '@/animation/AnimatedContent/AnimatedContent';
import DepositDialog from '@/components/bank/DepositDialog';

// Mock data for the demo
const mockBanks: BankDetails[] = [
    {
        accountNumber: '1234567890',
        routingNumber: '987654321',
        referenceCode: 'REF-001-XYZ',
        bankName: 'First National Bank'
    },
    {
        accountNumber: '0987654321',
        routingNumber: '123456789',
        referenceCode: 'REF-002-ABC',
        bankName: 'Global Trust Bank'
    }
];

// Mock balance data
const mockBalances = {
    USD: 12500.50,
    GBP: 9450.75,
    UTC: 15.25
};

// Mock transactions data
const mockTransactions = [
    {
        id: '1',
        fromBank: 'First National Bank',
        toAccount: 'BTC Wallet',
        walletAddress: '0x1234...5678',
        amount: 500,
        date: new Date('2023-05-10'),
        status: 'completed'
    },
    {
        id: '2',
        fromBank: 'Global Trust Bank',
        toAccount: 'ETH Wallet',
        walletAddress: '0x8765...4321',
        amount: 1200.50,
        date: new Date('2023-05-15'),
        status: 'pending'
    },
];

const Bank: React.FC = () => {
    const [banks, setBanks] = useState<BankDetails[]>(mockBanks);
    const [balances] = useState(mockBalances);
    const [transactions] = useState(mockTransactions);
    const [isAddBankOpen, setIsAddBankOpen] = useState(false);
    const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
    const [isDepositOpen, setIsDepositOpen] = useState(false);
    const [selectedBank, setSelectedBank] = useState<BankDetails | null>(null);
    const [showTransactions, setShowTransactions] = useState(false);

    const handleAddBank = (bankDetails: BankDetails) => {
        setBanks([...banks, bankDetails]);
        setIsAddBankOpen(false);
    };

    const handleWithdraw = (bankName: string) => {
        const bank = banks.find(b => b.bankName === bankName);
        if (bank) {
            setSelectedBank(bank);
            setIsWithdrawOpen(true);
        }
    };

    const handleToggleTransactions = () => {
        setShowTransactions(!showTransactions);
    };

    const handleDeposit = (bankName: string) => {
        const bank = banks.find(b => b.bankName === bankName);
        if (bank) {
            setSelectedBank(bank);
            setIsDepositOpen(true);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
            <Navbar />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8 max-w-7xl">
                <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
                        <h1 className="text-2xl sm:text-3xl font-bold">My Bank Accounts</h1>
                    </div>
                </FadeContent>

                <div className="space-y-6 sm:space-y-8">
                    <AnimatedContent
                        distance={70}
                        direction="vertical"
                        reverse={false}
                        config={{ tension: 80, friction: 20 }}
                        initialOpacity={0}
                        animateOpacity
                        scale={1.0}
                        threshold={0.2}
                        delay={500}
                    >
                        <BankBalancesSection balances={balances} />
                    </AnimatedContent>

                    <BankAccountsSection
                        banks={banks}
                        onAddBankClick={() => setIsAddBankOpen(true)}
                        onWithdraw={handleWithdraw}
                        onDeposit={handleDeposit}
                    />

                    <AnimatedContent
                        distance={70}
                        direction="vertical"
                        reverse={false}
                        config={{ tension: 80, friction: 20 }}
                        initialOpacity={0}
                        animateOpacity
                        scale={1.0}
                        threshold={0.2}
                        delay={500}
                    >
                        <TransactionsSection
                            transactions={transactions}
                            showTransactions={showTransactions}
                            onToggleTransactions={handleToggleTransactions}
                        />
                    </AnimatedContent>
                </div>
            </div>

            <AddBankDialog
                open={isAddBankOpen}
                onOpenChange={setIsAddBankOpen}
                onAddBank={handleAddBank}
            />

            {selectedBank && (
                <WithdrawDialog
                    open={isWithdrawOpen}
                    onOpenChange={setIsWithdrawOpen}
                    bank={selectedBank}
                />
            )}

            {selectedBank && (
                <DepositDialog
                    open={isDepositOpen}
                    onOpenChange={setIsDepositOpen}
                    selectedBankName={selectedBank.bankName}
                />
            )}
        </div>
    );
};

export default Bank;