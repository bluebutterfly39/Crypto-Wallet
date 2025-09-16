
import AnimatedContent from "@/animation/AnimatedContent/AnimatedContent";
import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const data = [
    { name: "Bitcoin", value: 4500, color: "#F7931A" },
    { name: "Ethereum", value: 2600, color: "#627EEA" },
    { name: "Solana", value: 1200, color: "#00FFA3" },
    { name: "USDC", value: 954, color: "#2775CA" },
];

const PortfolioDistribution = () => {
    const total = data.reduce((acc, entry) => acc + entry.value, 0);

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
            <div className="md:h-[545px] rounded-md border bg-[#151a28] p-4">
                <h2 className="md:text-2xl text-xl font-semibold mb-6">Portfolio Distribution</h2>

                <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={90}
                                paddingAngle={2}
                                dataKey="value"
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip
                                formatter={(value) => [`$${value}`, 'Amount']}
                                contentStyle={{
                                    backgroundColor: '#22b3d1',
                                    borderColor: 'hsl(var(--border))',
                                    borderRadius: '0.5rem',
                                }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-4">
                    {data.map((item) => (
                        <div key={item.name} className="flex items-center gap-2">
                            <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: item.color }}
                            ></div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate">{item.name}</p>
                                <div className="flex items-baseline justify-between">
                                    <p className="text-xs text-muted-foreground">${item.value}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {((item.value / total) * 100).toFixed(1)}%
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AnimatedContent>
    );
};

export default PortfolioDistribution;