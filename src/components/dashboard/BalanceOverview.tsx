
import React, { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import AnimatedContent from "@/animation/AnimatedContent/AnimatedContent";

const data = [
    { name: 'Jan', value: 4000 },
    { name: 'Feb', value: 3000 },
    { name: 'Mar', value: 5000 },
    { name: 'Apr', value: 2780 },
    { name: 'May', value: 1890 },
    { name: 'Jun', value: 2390 },
    { name: 'Jul', value: 3490 },
    { name: 'Aug', value: 4000 },
    { name: 'Sep', value: 5200 },
    { name: 'Oct', value: 5600 },
    { name: 'Nov', value: 6100 },
    { name: 'Dec', value: 7500 },
];

const timeRanges = [
    { label: "1D", value: "1d" },
    { label: "1W", value: "1w" },
    { label: "1M", value: "1m" },
    { label: "3M", value: "3m" },
    { label: "1Y", value: "1y", default: true },
    { label: "All", value: "all" },
];

const BalanceOverview = () => {
    const [selectedRange, setSelectedRange] = useState("1y");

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
            delay={800}
        >
            <div className="border rounded-md p-4 bg-[#151a28]">
                <div className="dashboard-card h-[350px]">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                        <div>
                            <h2 className="md:text-2xl text-xl font-semibold mb-1">Total Balance</h2>
                            <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-bold">$7,584.24</span>
                                <div className="flex items-center text-green-500">
                                    <ArrowUpRight size={16} />
                                    <span className="text-sm font-medium">+3.6%</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 md:mt-0 flex">
                            <div className="bg-muted p-1 rounded-lg flex">
                                {timeRanges.map((range) => (
                                    <button
                                        key={range.value}
                                        onClick={() => setSelectedRange(range.value)}
                                        className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${selectedRange === range.value
                                            ? "bg-primary text-primary-foreground"
                                            : "text-muted-foreground hover:text-foreground"
                                            }`}
                                    >
                                        {range.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart
                                data={data}
                                margin={{
                                    top: 5,
                                    right: 0,
                                    left: 0,
                                    bottom: 5,
                                }}
                            >
                                <defs>
                                    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" opacity={0.2} vertical={false} />
                                <XAxis
                                    dataKey="name"
                                    tick={{ fontSize: 12 }}
                                    tickLine={false}
                                    axisLine={false}
                                    stroke="hsl(var(--muted-foreground))"
                                />
                                <YAxis
                                    tick={{ fontSize: 12 }}
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(value) => `$${value}`}
                                    stroke="hsl(var(--muted-foreground))"
                                />
                                <Tooltip
                                    formatter={(value) => [`$${value}`, 'Balance']}
                                    contentStyle={{
                                        backgroundColor: 'hsl(var(--card))',
                                        borderColor: 'hsl(var(--border))',
                                        borderRadius: '0.5rem',
                                    }}
                                    itemStyle={{
                                        color: 'hsl(var(--foreground))'
                                    }}
                                    labelStyle={{
                                        color: 'hsl(var(--foreground))'
                                    }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="value"
                                    stroke="hsl(var(--primary))"
                                    fill="url(#colorGradient)"
                                    strokeWidth={2}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </AnimatedContent>
    );
};

export default BalanceOverview;