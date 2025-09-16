import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { ArrowDownRight, ArrowUpRight, CreditCard } from 'lucide-react';
import { BankDetails } from '@/types';

interface BankCardProps {
  bank: BankDetails;
  onWithdraw: () => void;
  onDeposit?: () => void;
}

const BankCard: React.FC<BankCardProps> = ({ bank, onWithdraw, onDeposit }) => {
  // Helper to format the account number for display (show only last 4 digits)
  const formatAccountNumber = (accountNumber: string) => {
    return `•••• ${accountNumber.slice(-4)}`;
  };

  return (
    <Card className="overflow-hidden h-full flex flex-col">
      <CardHeader className="bg-primary/10 pb-2 px-4 sm:px-6">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-base sm:text-lg">{bank.bankName}</CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              {formatAccountNumber(bank.accountNumber)}
            </CardDescription>
          </div>
          <div className="bg-primary/20 p-2 rounded-full">
            <CreditCard className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-4 px-4 sm:px-6 flex-grow">
        <div className="space-y-2 text-xs sm:text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Account Number:</span>
            <span className="font-mono">{formatAccountNumber(bank.accountNumber)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Routing Number:</span>
            <span className="font-mono">{bank.routingNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Reference Code:</span>
            <span className="font-mono text-[10px] sm:text-xs">{bank.referenceCode}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="bg-muted/30 px-4 sm:px-6 py-3 sm:py-4 flex justify-end items-center gap-4">
        <Button onClick={onDeposit} variant="outline" size="sm" className="w-full sm:w-auto">
          <ArrowDownRight className="mr-2 h-3 w-3" />
          Deposit
        </Button>
        <Button onClick={onWithdraw} variant="outline" size="sm" className="w-full sm:w-auto">
          <ArrowUpRight className="mr-2 h-3 w-3" />
          Withdraw
        </Button>
      </CardFooter>
    </Card>
  );
};

export default BankCard;
