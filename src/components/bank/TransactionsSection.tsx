import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import BankTransactionsTable from '@/components/bank/BankTransactionsTable';

interface Transaction {
  id: string;
  fromBank: string;
  toAccount: string;
  walletAddress: string;
  amount: number;
  date: Date;
  status: string;
}

interface TransactionsSectionProps {
  transactions: Transaction[];
  showTransactions: boolean;
  onToggleTransactions: () => void;
}

const TransactionsSection: React.FC<TransactionsSectionProps> = ({ 
  transactions, 
  showTransactions, 
  onToggleTransactions 
}) => {
  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <CardTitle className="text-xl sm:text-2xl">Recent Transactions</CardTitle>
            <CardDescription>History of your bank withdrawals</CardDescription>
          </div>
          <Button 
            variant="outline" 
            onClick={onToggleTransactions}
            className="w-full sm:w-auto"
          >
            {showTransactions ? 'Hide' : 'View'} All Transactions
          </Button>
        </div>
      </CardHeader>
      {showTransactions && (
        <CardContent className="px-0 sm:px-6">
          <div className="overflow-x-auto">
            <BankTransactionsTable transactions={transactions} />
          </div>
        </CardContent>
      )}
      <CardFooter className="flex justify-end pt-4">
        <Link to="/transactions">
          <Button variant="link" className="text-sm sm:text-base">View Complete Transaction History</Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default TransactionsSection;
