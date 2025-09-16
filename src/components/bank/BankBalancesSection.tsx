import React from 'react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";

interface BankBalancesSectionProps {
  balances: {
    USD: number;
    GBP: number;
    UTC: number;
  }
}

const BankBalancesSection: React.FC<BankBalancesSectionProps> = ({ balances }) => {
  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-xl sm:text-2xl">Total Balances</CardTitle>
        <CardDescription>Your available funds across all currencies</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card className="bg-muted/50">
            <CardContent className="p-4 sm:p-6">
              <div className="text-xl sm:text-2xl font-bold">${balances.USD.toLocaleString()}</div>
              <p className="text-sm sm:text-base text-muted-foreground">USD Balance</p>
            </CardContent>
          </Card>
          <Card className="bg-muted/50">
            <CardContent className="p-4 sm:p-6">
              <div className="text-xl sm:text-2xl font-bold">£{balances.GBP.toLocaleString()}</div>
              <p className="text-sm sm:text-base text-muted-foreground">GBP Balance</p>
            </CardContent>
          </Card>
          <Card className="bg-muted/50 sm:col-span-2 lg:col-span-1">
            <CardContent className="p-4 sm:p-6">
              <div className="text-xl sm:text-2xl font-bold">{balances.UTC.toLocaleString()} BTC</div>
              <p className="text-sm sm:text-base text-muted-foreground">UTC Balance</p>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  );
};

export default BankBalancesSection;
