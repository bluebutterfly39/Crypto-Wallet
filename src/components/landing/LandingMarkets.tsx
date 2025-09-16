
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Bitcoin, Coins } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import FadeContent from '@/animation/FadeContent/FadeContent';
import AnimatedContent from '@/animation/AnimatedContent/AnimatedContent';

const marketData = [
    {
        name: "Bitcoin",
        symbol: "BTC",
        price: "$67,293.45",
        change: "+2.4%",
        marketCap: "$1.3T",
        volume: "$24.8B",
        trend: "up",
        private: "Medium"
    },
    {
        name: "Monero",
        symbol: "XMR",
        price: "$183.12",
        change: "+4.8%",
        marketCap: "$3.3B",
        volume: "$128.6M",
        trend: "up",
        private: "High"
    },
    {
        name: "Zcash",
        symbol: "ZEC",
        price: "$98.78",
        change: "+5.2%",
        marketCap: "$1.4B",
        volume: "$84.2M",
        trend: "up",
        private: "High"
    },
    {
        name: "Dash",
        symbol: "DASH",
        price: "$36.45",
        change: "-1.2%",
        marketCap: "$420.1M",
        volume: "$102.5M",
        trend: "down",
        private: "Medium"
    }
];

const LandingMarkets: React.FC = () => {
    return (
        <section className="py-20 bg-gradient-to-br from-background via-background to-secondary/10">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-10">
                    <div className="space-y-2">
                        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent py-4">Privacy Coin Markets</h2>
                        </FadeContent>
                        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                                Trade privacy-focused cryptocurrencies with no identity verification
                            </p>
                        </FadeContent>
                    </div>
                </div>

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
                    <div className="overflow-x-auto">
                        <div className="inline-block min-w-full align-middle">
                            <div className="overflow-hidden border rounded-lg bg-card/70 backdrop-blur-sm">
                                <table className="min-w-full divide-y divide-border">
                                    <thead className="bg-muted/30">
                                        <tr>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Asset</th>
                                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">Price</th>
                                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">24h Change</th>
                                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider hidden md:table-cell">Market Cap</th>
                                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider hidden lg:table-cell">Privacy Level</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-card divide-y divide-border">
                                        {marketData.map((crypto, index) => (
                                            <tr key={index} className="transition-colors hover:bg-muted/30">
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-full bg-primary/10">
                                                            {crypto.symbol === "BTC" ? <Bitcoin className="h-6 w-6 text-amber-500" /> : <Coins className="h-6 w-6 text-primary" />}
                                                        </div>
                                                        <div className="ml-4">
                                                            <div className="text-sm font-medium">{crypto.name}</div>
                                                            <div className="text-xs text-muted-foreground">{crypto.symbol}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right">
                                                    <div className="text-sm font-semibold">{crypto.price}</div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right">
                                                    <div className={`text-sm font-medium flex items-center justify-end ${crypto.trend === "up" ? "text-success" : "text-destructive"}`}>
                                                        {crypto.trend === "up" ?
                                                            <TrendingUp className="h-4 w-4 mr-1" /> :
                                                            <TrendingDown className="h-4 w-4 mr-1" />}
                                                        {crypto.change}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-muted-foreground hidden md:table-cell">
                                                    {crypto.marketCap}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium hidden lg:table-cell">
                                                    <span className={`px-2 py-1 rounded-full text-xs ${crypto.private === "High" ? "bg-success/20 text-success" : "bg-primary/20 text-primary"}`}>
                                                        {crypto.private}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </AnimatedContent>

                <AnimatedContent
                    distance={70}
                    direction="vertical"
                    reverse={false}
                    config={{ tension: 80, friction: 20 }}
                    initialOpacity={0}
                    animateOpacity
                    scale={1.0}
                    threshold={0.2}
                    delay={550}
                >
                    <div className="flex justify-center mt-8">
                        <Link to="/marketplace">
                            <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
                                Trade Anonymously
                            </Button>
                        </Link>
                    </div>
                </AnimatedContent>
            </div>
        </section>
    );
};

export default LandingMarkets;