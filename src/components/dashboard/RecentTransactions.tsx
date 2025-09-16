import React from "react";
import { ArrowUpRight, ArrowDownRight, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import AnimatedContent from "@/animation/AnimatedContent/AnimatedContent";
import { useWallet } from "@/context/WalletContext";

type TransactionType = "deposit" | "withdrawal" | "exchange" | "transfer" | "swap" | "purchase";

interface Transaction {
    id: string;
    type: TransactionType;
    amount: number;
    cryptocurrency: string;
    status: "completed" | "pending" | "failed";
    timestamp: string;
    hash: string;
    from: string;
    to: string;
    value: number;
}

const getTransactionIcon = (type: TransactionType) => {
    switch (type) {
        case "deposit":
            return <ArrowDownRight size={16} className="text-green-500" />;
        case "withdrawal":
            return <ArrowUpRight size={16} className="text-red-500" />;
        case "transfer":
            return <ArrowUpRight size={16} className="text-blue-500" />;
        case "swap":
            return (
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-blue-500"
                >
                    <path d="m17 10-5-6-5 6" />
                    <path d="m17 14-5 6-5-6" />
                </svg>
            );
        case "purchase":
            return <ArrowDownRight size={16} className="text-green-500" />;
        default:
            return <ArrowUpRight size={16} className="text-gray-500" />;
    }
};

const formatAmount = (amount: number, cryptocurrency: string) => {
    const sign = amount >= 0 ? "+" : "";
    return `${sign}${amount.toFixed(8)} ${cryptocurrency}`;
};

const formatDate = (timestamp: string) => {
    if (!timestamp) return '';

    try {
        const date = new Date(timestamp);
        if (isNaN(date.getTime())) return '';

        const now = new Date();
        const diff = now.getTime() - date.getTime();
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        const timeString = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const dateString = date.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });

        if (days === 0) {
            return `Today, ${timeString}`;
        } else if (days === 1) {
            return `Yesterday, ${timeString}`;
        } else {
            return dateString;
        }
    } catch (error) {
        console.error('Error formatting date:', error);
        return '';
    }
};

const RecentTransactions = () => {
    const { transactions } = useWallet();
    const [searchQuery, setSearchQuery] = React.useState("");

    const filteredTransactions = transactions.filter(tx => {
        const searchLower = searchQuery.toLowerCase();
        return (
            tx.cryptocurrency.toLowerCase().includes(searchLower) ||
            (tx.type as string).toLowerCase().includes(searchLower) ||
            tx.from.toLowerCase().includes(searchLower) ||
            tx.to.toLowerCase().includes(searchLower)
        );
    });

    return (
        <AnimatedContent
            distance={50}
            direction="vertical"
            reverse={false}
            config={{ tension: 80, friction: 20 }}
            initialOpacity={0}
            animateOpacity
            scale={1.0}
            threshold={0.2}
            delay={1000}
        >
            <div className="rounded-md border bg-[#151a28] p-4 text-center">
                <div className="flex md:flex-row flex-col gap-2 items-center justify-between mb-6">
                    <h2 className="md:text-2xl text-xl font-semibold">Recent Transactions</h2>

                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search transactions"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9 pr-4 py-2 text-sm bg-muted border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                        <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                    </div>
                </div>

                <div className="divide-y divide-border">
                    {filteredTransactions.map((tx) => (
                        <div key={tx.id} className="py-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="bg-muted p-2 rounded-lg">
                                    {getTransactionIcon(tx.type as TransactionType)}
                                </div>
                                <div>
                                    <p className="font-medium">{(tx.type as string).charAt(0).toUpperCase() + (tx.type as string).slice(1)} {tx.cryptocurrency}</p>
                                    <p className="text-xs text-muted-foreground">{formatDate(tx.timestamp)}</p>
                                </div>
                            </div>

                            <div className="text-right">
                                <p className={cn(
                                    "font-semibold",
                                    tx.type === "deposit" || tx.type === "purchase" ? "text-green-500" : "",
                                    tx.type === "withdrawal" ? "text-red-500" : "",
                                    tx.type === "transfer" || tx.type === "swap" ? "text-blue-500" : ""
                                )}>
                                    {formatAmount(tx.amount, tx.cryptocurrency)}
                                </p>
                                <span className={cn(
                                    "text-xs px-2 py-0.5 rounded-full",
                                    tx.status === "completed" ? "bg-green-500/10 text-green-500" : "",
                                    tx.status === "pending" ? "bg-amber-500/10 text-amber-500" : "",
                                    tx.status === "failed" ? "bg-red-500/10 text-red-500" : "",
                                )}>
                                    {tx.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredTransactions.length === 0 && (
                    <div className="py-8 text-center text-muted-foreground">
                        No transactions found
                    </div>
                )}

                <button className="text-center text-sm font-medium text-primary hover:underline transition-colors mt-2" onClick={() => window.location.href = "/transactions"}>
                    View All Transactions
                </button>
            </div>
        </AnimatedContent>
    );
};

export default RecentTransactions;
