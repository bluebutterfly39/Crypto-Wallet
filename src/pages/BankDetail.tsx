import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Label } from '@/components/ui/label';
import { BankDetails } from '@/types';
import { useBank } from '@/context/BankContext';
import BankDetailsCard from '@/components/dashboard/BankDetailsCard';
import BankTransactionTable, { BankTransaction } from '@/components/dashboard/BankTransactionTable';
import FadeContent from '@/animation/FadeContent/FadeContent';
import AnimatedContent from '@/animation/AnimatedContent/AnimatedContent';

// Mock data for transactions - replace with real data from your backend
const mockTransactions: BankTransaction[] = [
    {
        id: '1',
        type: 'deposit',
        amount: 1000.00,
        date: new Date('2024-03-15T10:30:00'),
        status: 'completed',
        reference: 'DEP-2024-001'
    },
    {
        id: '2',
        type: 'withdrawal',
        amount: 500.00,
        date: new Date('2024-03-14T15:45:00'),
        status: 'completed',
        reference: 'WD-2024-001'
    },
    {
        id: '3',
        type: 'deposit',
        amount: 750.00,
        date: new Date('2024-03-13T09:15:00'),
        status: 'pending',
        reference: 'DEP-2024-002'
    },
    {
        id: '4',
        type: 'withdrawal',
        amount: 200.00,
        date: new Date('2024-03-12T14:20:00'),
        status: 'failed',
        reference: 'WD-2024-002'
    }
];

const BankDetail: React.FC = () => {
    const { bankDetails, updateBankDetails } = useBank();

    const [bankInfo, setBankInfo] = useState<BankDetails>(bankDetails || {
        accountNumber: '',
        routingNumber: '',
        referenceCode: '',
        bankName: ''
    });

    const handleBankInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setBankInfo({
            ...bankInfo,
            [e.target.name]: e.target.value
        });
    };

    const saveBankInfo = () => {
        // Generate a reference code if it doesn't exist
        const updatedBankInfo = {
            ...bankInfo,
            referenceCode: bankInfo.referenceCode || `REF-${Date.now()}`
        };

        updateBankDetails(updatedBankInfo);
        toast.success("Bank information updated successfully!");
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
            <Navbar />

            <div className="p-4 md:p-8">
                <div className="max-w-4xl mx-auto space-y-8">
                    <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                        <h1 className="text-3xl font-bold mb-6">Bank Information</h1>
                    </FadeContent>
                    {bankDetails ? (
                        <>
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
                                <BankDetailsCard bankDetails={bankDetails} />
                            </AnimatedContent>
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
                                <div className="mt-8 bg-[#172033] rounded-md p-4">
                                    <h2 className="text-2xl font-semibold mb-4">Bank Transaction History</h2>
                                    <BankTransactionTable transactions={mockTransactions} />
                                </div>
                            </AnimatedContent>
                            
                        </>
                    ) : (
                        <Card className="p-0.5 [background:linear-gradient(45deg,#172033,theme(colors.slate.800)_50%,#172033)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.slate.600/.48)_80%,_theme(colors.indigo.500)_86%,_theme(colors.indigo.300)_90%,_theme(colors.indigo.500)_94%,_theme(colors.slate.600/.48))_border-box] rounded-md border border-transparent animate-border">
                            <CardHeader>
                                <CardTitle>Add Bank Details</CardTitle>
                                <CardDescription>Enter your bank account information to enable deposits and withdrawals</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid w-full items-center gap-2">
                                    <Label htmlFor="bankName">Bank Name</Label>
                                    <Input
                                        id="bankName"
                                        name="bankName"
                                        value={bankInfo.bankName}
                                        onChange={handleBankInfoChange}
                                        placeholder="Bank name"
                                    />
                                </div>

                                <div className="grid w-full items-center gap-2">
                                    <Label htmlFor="accountNumber">Account Number</Label>
                                    <Input
                                        id="accountNumber"
                                        name="accountNumber"
                                        value={bankInfo.accountNumber}
                                        onChange={handleBankInfoChange}
                                        placeholder="Account number"
                                    />
                                </div>

                                <div className="grid w-full items-center gap-2">
                                    <Label htmlFor="routingNumber">Routing Number</Label>
                                    <Input
                                        id="routingNumber"
                                        name="routingNumber"
                                        value={bankInfo.routingNumber}
                                        onChange={handleBankInfoChange}
                                        placeholder="Routing number"
                                    />
                                </div>

                                <div className="grid w-full items-center gap-2">
                                    <Label htmlFor="referenceCode">Reference Code</Label>
                                    <Input
                                        id="referenceCode"
                                        name="referenceCode"
                                        value={bankInfo.referenceCode}
                                        onChange={handleBankInfoChange}
                                        placeholder="Reference code"
                                        disabled
                                    />
                                    <p className="text-xs text-muted-foreground">This code will be generated automatically when you save</p>
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button onClick={saveBankInfo}>Save Bank Details</Button>
                            </CardFooter>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BankDetail;
