import React, { useState } from "react";
import { ArrowUpRight, ArrowDownRight, CreditCard } from "lucide-react";
import AnimatedContent from "@/animation/AnimatedContent/AnimatedContent";
import DepositDialog from "./DepositDialog";
import WithdrawDialog from "./WithdrawDialog";

const QuickActions = () => {
    const [openDepositDialog, setOpenDepositDialog] = useState(false);
    const [openWithdrawDialog, setOpenWithdrawDialog] = useState(false);

    const actions = [
        {
            title: "Deposit",
            icon: <ArrowDownRight size={20} className="text-green-500" />,
            description: "Add funds",
        },
        {
            title: "Withdraw",
            icon: <ArrowUpRight size={20} className="text-red-500" />,
            description: "Cash out",
        },
        {
            title: "Bank Access",
            icon: <CreditCard size={20} className="text-blue-500" />,
            description: "Add Bank",
        },
        {
            title: "Card",
            icon: <CreditCard size={20} className="text-purple-500" />,
            description: "Manage cards",
        },
    ];

    const handleDialogOpen = (title: string) => {
        if (title === "Deposit") setOpenDepositDialog(true);
        else if (title === "Withdraw") setOpenWithdrawDialog(true);
        else if (title === "Bank Access") window.location.href = "/bank";
    }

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
            <div className="dashboard-card border-flow bg-[#151a28] p-4 rounded-md border">

                <h2 className="md:text-2xl text-xl font-semibold mb-4">Quick Actions</h2>

                <div className="grid grid-cols-2 gap-2">
                    {actions.map((action, index) => (
                        <button
                            key={index}
                            className="w-full flex flex-col items-center justify-center p-3 bg-background rounded-lg border border-border hover:border-primary/50 hover:shadow-sm transition-all"
                            onClick={() => handleDialogOpen(action.title)}
                        >
                            <div className="mb-2 bg-muted p-2 rounded-full">
                                {action.icon}
                            </div>
                            <span className="font-medium text-sm">{action.title}</span>
                            <span className="text-xs text-muted-foreground">{action.description}</span>
                        </button>
                    ))}
                </div>

                <DepositDialog open={openDepositDialog} onOpenChange={setOpenDepositDialog} />
                <WithdrawDialog open={openWithdrawDialog} onOpenChange={setOpenWithdrawDialog} />
            </div>
        </AnimatedContent>
    );
};

export default QuickActions;
