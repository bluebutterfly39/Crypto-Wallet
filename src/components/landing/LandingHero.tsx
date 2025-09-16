import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import FadeContent from '@/animation/FadeContent/FadeContent';
import AnimatedContent from '@/animation/AnimatedContent/AnimatedContent';

interface Token {
    name: string;
    balance: string;
    icon: React.ReactNode;
    content: string
}

const LandingHero: React.FC = () => {

    const tokens: Token[] = [
        {
            name: 'Bitcoin',
            balance: "1.24 BTC",
            icon: <Shield className="h-4 w-4 text-primary" />,
            content: 'No ID Required'
        },
        {
            name: 'Ethereum',
            balance: "15.4 ETH",
            icon: <Shield className="h-4 w-4 text-primary" />,
            content: 'Full Privacy'
        },
        {
            name: 'Monero',
            balance: "25.3 XMR",
            icon: <UserRound className="h-4 w-4 text-primary" />,
            content: '100% Anonymous'
        },
        {
            name: 'Zcash',
            balance: "55.8 ZEC",
            icon: <UserRound className="h-4 w-4 text-primary" />,
            content: 'Private Trades'
        }
    ];

    return (
        <section className="py-12 sm:py-16 md:py-20 lg:py-32 bg-gradient-to-br from-background via-background to-secondary/30">
            <div className="container px-4 md:px-6 mx-auto max-w-7xl">
                <div className="grid gap-8 lg:grid-cols-[1fr_500px] lg:gap-12 xl:grid-cols-[1fr_550px]">
                    <div className="flex flex-col justify-center space-y-6 sm:space-y-8">
                        <div className="space-y-4 sm:space-y-6">
                            <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tighter leading-tight sm:leading-none py-2 sm:py-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                                    True Financial Privacy with Zero Verification
                                </h1>
                            </FadeContent>

                            <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                                <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-[600px] leading-relaxed">
                                    Say goodbye to invasive identity checks. NoKYC empowers users to access decentralized finance, services, and platforms without compromising
                                    their privacy. Built for the privacy-conscious, our platform eliminates traditional KYC barriers while ensuring security, transparency, and trust.
                                    Your data. Your rights. Your rules.
                                </p>
                            </FadeContent>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
                            <div className="w-full sm:w-auto">
                                <AnimatedContent
                                    distance={70}
                                    direction="horizontal"
                                    reverse={true}
                                    config={{ tension: 80, friction: 20 }}
                                    initialOpacity={0}
                                    animateOpacity
                                    scale={1.0}
                                    threshold={0.2}
                                    delay={500}
                                >
                                    <Link to="/dashboard" className="w-full sm:w-auto block">
                                        <Button size="lg" className="w-full sm:w-auto gap-1 bg-gradient-to-r from-primary to-accent hover:opacity-90">
                                            Get Started
                                            <ArrowRight className="h-4 w-4" />
                                        </Button>
                                    </Link>
                                </AnimatedContent>
                            </div>

                            <div className="w-full sm:w-auto">
                                <AnimatedContent
                                    distance={70}
                                    direction="horizontal"
                                    reverse={false}
                                    config={{ tension: 80, friction: 20 }}
                                    initialOpacity={0}
                                    animateOpacity
                                    scale={1.0}
                                    threshold={0.2}
                                    delay={500}
                                >
                                    <Link to="/dashboard" className="w-full sm:w-auto block">
                                        <Button size="lg" variant="outline" className="w-full sm:w-auto">
                                            Login
                                        </Button>
                                    </Link>
                                </AnimatedContent>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center justify-center mt-8 lg:mt-0">
                        <div className="relative w-full max-w-[500px] aspect-square">
                            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/30 to-accent/30 blur-2xl sm:blur-3xl opacity-20 sm:opacity-30"></div>
                            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 z-10">
                                {
                                    tokens.map((token, index) => (
                                        <div key={index} className="w-full">
                                            <AnimatedContent
                                                distance={70}
                                                direction="vertical"
                                                reverse={false}
                                                config={{ tension: 80, friction: 20 }}
                                                initialOpacity={0}
                                                animateOpacity
                                                scale={1.0}
                                                threshold={0.2}
                                                delay={500 * (index + 1)}
                                            >
                                                <div className="h-20 sm:h-24 w-full rounded-xl bg-background/80 p-3 sm:p-4 border border-primary/20 shadow-lg backdrop-blur-sm">
                                                    <div className="flex justify-between items-center">
                                                        <div className="text-xs sm:text-sm font-medium">{token.name}</div>
                                                        {token.icon}
                                                    </div>
                                                    <div className="mt-1 sm:mt-2 text-lg sm:text-xl font-semibold">{token.balance}</div>
                                                    <div className="text-[10px] sm:text-xs text-muted-foreground">{token.content}</div>
                                                </div>
                                            </AnimatedContent>
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LandingHero;
