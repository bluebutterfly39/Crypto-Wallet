import React from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

export interface BankTransaction {
    id: string;
    type: 'deposit' | 'withdrawal';
    amount: number;
    date: Date;
    status: 'pending' | 'completed' | 'failed';
    reference: string;
}

interface BankTransactionTableProps {
    transactions: BankTransaction[];
}

const BankTransactionTable: React.FC<BankTransactionTableProps> = ({ transactions }) => {
    const getStatusColor = (status: BankTransaction['status']) => {
        switch (status) {
            case 'completed':
                return 'bg-green-500/10 text-green-500';
            case 'pending':
                return 'bg-yellow-500/10 text-yellow-500';
            case 'failed':
                return 'bg-red-500/10 text-red-500';
            default:
                return 'bg-gray-500/10 text-gray-500';
        }
    };

    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>#</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Reference</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {transactions.map((transaction, index) => (
                        <TableRow key={transaction.id}>
                            <TableCell>{index + 1}</TableCell>
                            <TableCell>
                                <Badge variant={transaction.type === 'deposit' ? 'default' : 'secondary'}>
                                    {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                                </Badge>
                            </TableCell>
                            <TableCell className="font-medium">
                                ${transaction.amount.toFixed(2)}
                            </TableCell>
                            <TableCell>{format(transaction.date, 'MMM dd, yyyy HH:mm')}</TableCell>
                            <TableCell>
                                <Badge className={getStatusColor(transaction.status)}>
                                    {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                                </Badge>
                            </TableCell>
                            <TableCell className="font-mono text-sm">
                                {transaction.reference}
                            </TableCell>
                        </TableRow>
                    ))}
                    {transactions.length === 0 && (
                        <TableRow>
                            <TableCell colSpan={6} className="text-center py-4 text-muted-foreground">
                                No transactions found
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    );
};

export default BankTransactionTable; 