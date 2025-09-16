
import React, { ReactNode } from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";

type StatTrend = "up" | "down" | "neutral";

interface StatsCardProps {
    title: string;
    value: string;
    change?: string;
    trend?: StatTrend;
    icon: ReactNode;
    isLoading?: boolean;
}

const StatsCard = ({
    title,
    value,
    change,
    trend = "neutral",
    icon,
    isLoading = false
}: StatsCardProps) => {
    return (
        <div className="h-full border rounded-md bg-[#151a28] p-4">
            {isLoading ? (
                <div className="animate-pulse">
                    <div className="h-5 w-20 bg-muted rounded mb-3"></div>
                    <div className="h-8 w-32 bg-muted rounded mb-2"></div>
                    <div className="h-5 w-16 bg-muted rounded"></div>
                </div>
            ) : (
                <>
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="text-muted-foreground font-medium text-sm">{title}</h3>
                        <div className="bg-primary/10 text-primary p-2 rounded-lg">
                            {icon}
                        </div>
                    </div>

                    <div>
                        <p className="text-2xl font-bold mb-1">{value}</p>
                        {change && (
                            <div className="flex items-center">
                                {trend === "up" && (
                                    <ArrowUpRight size={16} className="text-green-500" />
                                )}
                                {trend === "down" && (
                                    <ArrowDownRight size={16} className="text-red-500" />
                                )}
                                <span className={cn(
                                    "text-xs font-medium",
                                    trend === "up" ? "text-green-500" : "",
                                    trend === "down" ? "text-red-500" : "",
                                    trend === "neutral" ? "text-muted-foreground" : ""
                                )}>
                                    {change}
                                </span>
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default StatsCard;