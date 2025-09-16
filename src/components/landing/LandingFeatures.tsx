
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wallet, Shield, Globe, ChartBar, UserRound } from 'lucide-react';
import FadeContent from '@/animation/FadeContent/FadeContent';
import AnimatedContent from '@/animation/AnimatedContent/AnimatedContent';

const features = [
    {
        icon: <UserRound className="h-10 w-10 text-primary" />,
        title: "Zero KYC Requirements",
        description: "Trade cryptocurrency without identity verification or paperwork. Your personal information remains yours alone."
    },
    {
        icon: <Shield className="h-10 w-10 text-primary" />,
        title: "Total Anonymity",
        description: "Our platform never collects personal data. Use privacy coins like Monero and ZCash for enhanced anonymity."
    },
    {
        icon: <Globe className="h-10 w-10 text-primary" />,
        title: "Borderless Access",
        description: "Access from anywhere in the world without restrictions. No IP blocking or geolocation tracking."
    },
    {
        icon: <ChartBar className="h-10 w-10 text-primary" />,
        title: "Private Analytics",
        description: "Track your portfolio performance with private analytics that never leave your device."
    },
    {
        icon: <Wallet className="h-10 w-10 text-primary" />,
        title: "Non-Custodial Wallets",
        description: "Maintain complete control of your private keys. We never hold your assets or have access to your funds."
    }
];

const LandingFeatures: React.FC = () => {
    return (
        <section className="py-20 bg-secondary/10">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent py-4">Privacy-First Features</h2>
                        </FadeContent>
                        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                                FlowLux provides everything you need for private, anonymous cryptocurrency trading
                            </p>
                        </FadeContent>
                    </div>
                </div>
                <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 mt-12">
                    {features.map((feature, index) => (
                        <AnimatedContent
                            key={index}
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
                            <Card key={index} className="bg-card border-primary/20 shadow-sm hover:shadow-md transition-all duration-300">
                                <CardHeader>
                                    <div className="mb-2">{feature.icon}</div>
                                    <CardTitle>{feature.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">{feature.description}</p>
                                </CardContent>
                            </Card>
                        </AnimatedContent>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LandingFeatures;