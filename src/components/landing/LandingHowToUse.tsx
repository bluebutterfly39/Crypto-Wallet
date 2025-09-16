
import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import {
    PenLine,
    ShieldCheck,
    Wallet,
    ArrowRightLeft,
    ArrowRight
} from 'lucide-react';
import FadeContent from '@/animation/FadeContent/FadeContent';
import AnimatedContent from '@/animation/AnimatedContent/AnimatedContent';

const LandingHowToUse: React.FC = () => {
    return (
        <section id="how-to-use" className="py-20 bg-secondary/10">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <div className="space-y-2">
                        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                                How To Use No-KYC
                            </h2>
                        </FadeContent>

                        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                                Start trading with complete anonymity in just a few simple steps
                            </p>
                        </FadeContent>
                    </div>
                </div>

                <div className="grid gap-8 md:gap-12 mt-12">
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
                        <div className="flex flex-col md:flex-row gap-6 items-center">
                            <div className="bg-primary/10 p-4 rounded-full flex-shrink-0">
                                <PenLine className="h-12 w-12 text-primary" />
                                <div className="absolute bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center -mt-2 -ml-2 border-4 border-background">
                                    1
                                </div>
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <h3 className="text-xl font-bold mb-2">Create Anonymous Account</h3>
                                <p className="text-muted-foreground mb-4">
                                    Sign up with just a username and password. No email, phone number, or personal information required. Your privacy is our priority.
                                </p>
                            </div>
                        </div>
                    </AnimatedContent>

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
                        <div className="flex flex-col md:flex-row gap-6 items-center">
                            <div className="bg-primary/10 p-4 rounded-full flex-shrink-0">
                                <ShieldCheck className="h-12 w-12 text-primary" />
                                <div className="absolute bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center -mt-2 -ml-2 border-4 border-background">
                                    2
                                </div>
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <h3 className="text-xl font-bold mb-2">Secure Your Wallet</h3>
                                <p className="text-muted-foreground mb-4">
                                    Set up your private key and backup phrase. We recommend using a hardware wallet for added security. Remember, you have full control of your keys.
                                </p>
                            </div>
                        </div>
                    </AnimatedContent>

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
                        <div className="flex flex-col md:flex-row gap-6 items-center">
                            <div className="bg-primary/10 p-4 rounded-full flex-shrink-0">
                                <Wallet className="h-12 w-12 text-primary" />
                                <div className="absolute bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center -mt-2 -ml-2 border-4 border-background">
                                    3
                                </div>
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <h3 className="text-xl font-bold mb-2">Fund Your Account</h3>
                                <p className="text-muted-foreground mb-4">
                                    Deposit crypto directly into your wallet. We support Bitcoin, Monero, Ethereum, and other privacy-focused cryptocurrencies. No banking information needed.
                                </p>
                            </div>
                        </div>
                    </AnimatedContent>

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
                        <div className="flex flex-col md:flex-row gap-6 items-center">
                            <div className="bg-primary/10 p-4 rounded-full flex-shrink-0">
                                <ArrowRightLeft className="h-12 w-12 text-primary" />
                                <div className="absolute bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center -mt-2 -ml-2 border-4 border-background">
                                    4
                                </div>
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <h3 className="text-xl font-bold mb-2">Start Trading</h3>
                                <p className="text-muted-foreground mb-4">
                                    Begin trading instantly with our no-KYC exchange. Access all markets, set up automated trading, or use our mixing service for enhanced privacy.
                                </p>
                            </div>
                        </div>
                    </AnimatedContent>

                </div>

                <div className="mt-16 text-center">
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
                        <Button size="lg" className="gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90">
                            View Detailed Guide
                            <ArrowRight className="h-4 w-4" />
                        </Button>
                    </AnimatedContent>
                </div>
            </div>
        </section>
    );
};

export default LandingHowToUse;