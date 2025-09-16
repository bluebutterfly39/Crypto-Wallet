import React from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

interface Transaction {
  id: string;
  fromBank: string;
  toAccount: string;
  walletAddress: string;
  amount: number;
  date: Date;
  status: string;
}

interface BankTransactionsTableProps {
  transactions: Transaction[];
}

const BankTransactionsTable: React.FC<BankTransactionsTableProps> = ({ transactions }) => {
  const formatDate = (date: Date) => {
    return format(date, 'MMM d, yyyy');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="default" className="bg-green-600">Completed</Badge>;
      case 'pending':
        return <Badge variant="outline" className="text-amber-500 border-amber-500">Pending</Badge>;
      case 'failed':
        return <Badge variant="destructive">Failed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12 text-xs sm:text-sm">#</TableHead>
            <TableHead className="text-xs sm:text-sm">From</TableHead>
            <TableHead className="text-xs sm:text-sm">To</TableHead>
            <TableHead className="text-right text-xs sm:text-sm">Amount</TableHead>
            <TableHead className="hidden sm:table-cell text-xs sm:text-sm">Date</TableHead>
            <TableHead className="text-xs sm:text-sm">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="h-24 text-center text-sm sm:text-base">
                No transaction history found
              </TableCell>
            </TableRow>
          ) : (
            transactions.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell className="font-mono text-[10px] sm:text-xs">{transaction.id}</TableCell>
                <TableCell className="text-xs sm:text-sm">{transaction.fromBank}</TableCell>
                <TableCell>
                  <div>
                    <div className="text-xs sm:text-sm">{transaction.toAccount}</div>
                    <div className="text-[10px] sm:text-xs text-muted-foreground truncate max-w-[120px] sm:max-w-36">
                      {transaction.walletAddress}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right text-xs sm:text-sm">
                  ${transaction.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </TableCell>
                <TableCell className="hidden sm:table-cell text-xs sm:text-sm">
                  {formatDate(transaction.date)}
                </TableCell>
                <TableCell className="text-xs sm:text-sm">{getStatusBadge(transaction.status)}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default BankTransactionsTable;
