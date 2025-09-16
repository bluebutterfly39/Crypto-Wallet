import React from 'react';
import {
  Card,
  CardContent
} from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { PlusCircle, PlusIcon, AlertCircle } from 'lucide-react';
import BankCard from '@/components/bank/BankCard';
import { BankDetails } from '@/types';
import FadeContent from '@/animation/FadeContent/FadeContent';
import AnimatedContent from '@/animation/AnimatedContent/AnimatedContent';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface BankAccountsSectionProps {
  banks: BankDetails[];
  onAddBankClick: () => void;
  onWithdraw: (bankName: string) => void;
  onDeposit: (bankName: string) => void;
  isLoading?: boolean;
  error?: string | null;
}

const BankAccountsSection: React.FC<BankAccountsSectionProps> = ({
  banks,
  onAddBankClick,
  onWithdraw,
  onDeposit,
  isLoading = false,
  error = null
}) => {
  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-[17rem] w-full rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive" className="mb-4">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-6">
      <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-semibold">My Bank Accounts</h2>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  onClick={onAddBankClick} 
                  variant="outline" 
                  size="sm"
                  className="hidden sm:flex"
                  aria-label="Add new bank account"
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Bank Account
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Add a new bank account to your wallet</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </FadeContent>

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
        {banks.length === 0 ? (
          <Card className="bg-muted/50 border-dashed">
            <CardContent className="py-12 sm:py-16 text-center">
              <div className="max-w-sm mx-auto space-y-4">
                <div className="rounded-full bg-muted/70 p-4 w-fit mx-auto">
                  <PlusCircle className="h-8 w-8 text-muted-foreground" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">No Bank Accounts Yet</h3>
                  <p className="text-muted-foreground text-sm">
                    Start by adding your first bank account to manage your crypto transactions
                  </p>
                </div>
                <Button 
                  onClick={onAddBankClick} 
                  variant="default" 
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Your First Bank Account
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
            {banks.map((bank, index) => (
              <BankCard
                key={`${bank.bankName}-${index}`}
                bank={bank}
                onWithdraw={() => onWithdraw(bank.bankName)}
                onDeposit={() => onDeposit(bank.bankName)}
              />
            ))}
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Card 
                    className="overflow-hidden flex justify-center group items-center w-full cursor-pointer hover:border-primary/50 transition-colors duration-200 h-[17rem] bg-muted/30 hover:bg-muted/50" 
                    onClick={onAddBankClick}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        onAddBankClick();
                      }
                    }}
                    aria-label="Add new bank account"
                  >
                    <div className="border p-4 rounded-full bg-muted/50 group-hover:scale-110 transition-transform duration-300">
                      <PlusIcon className='w-14 h-14 group-hover:rotate-180 transition-transform duration-500' />
                    </div>
                  </Card>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Add another bank account</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        )}
      </AnimatedContent>
    </div>
  );
};

export default BankAccountsSection;
