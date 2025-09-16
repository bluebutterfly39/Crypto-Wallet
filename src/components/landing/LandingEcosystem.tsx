import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, UserRound, Lock, Globe } from 'lucide-react';
import FadeContent from '@/animation/FadeContent/FadeContent';
import AnimatedContent from '@/animation/AnimatedContent/AnimatedContent';

const LandingEcosystem: React.FC = () => {
    return (
        <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-background to-secondary/20">
            <div className="container px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2 max-w-3xl mx-auto">
                        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent py-2 sm:py-4">Privacy Ecosystem</h2>
                        </FadeContent>
                        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                            <p className="text-base sm:text-lg md:text-xl text-muted-foreground px-2 sm:px-4 md:px-0">
                                Experience the full potential of private finance with our comprehensive privacy ecosystem
                            </p>
                        </FadeContent>
                    </div>
                </div>

                <div className="mt-8 sm:mt-10 md:mt-12">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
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
                            <Card className="bg-card/80 backdrop-blur-sm border-primary/20 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden relative group">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <CardHeader>
                                    <div className="flex items-center space-x-4">
                                        <div className="bg-primary/10 p-3 rounded-full">
                                            <Shield className="h-8 w-8 text-primary" />
                                        </div>
                                        <CardTitle>Privacy Coins</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">
                                        Access a wide selection of privacy-focused cryptocurrencies like Monero, Zcash, Dash, and Secret Network without identity verification.
                                    </p>
                                    <div className="mt-6 grid grid-cols-3 gap-2">
                                        <div className="bg-muted/20 p-2 rounded-md text-center text-xs">Monero</div>
                                        <div className="bg-muted/20 p-2 rounded-md text-center text-xs">Zcash</div>
                                        <div className="bg-muted/20 p-2 rounded-md text-center text-xs">Dash</div>
                                    </div>
                                </CardContent>
                            </Card>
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
                            delay={600}
                        >
                            <Card className="bg-card/80 backdrop-blur-sm border-primary/20 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden relative group">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <CardHeader>
                                    <div className="flex items-center space-x-4">
                                        <div className="bg-primary/10 p-3 rounded-full">
                                            <UserRound className="h-8 w-8 text-primary" />
                                        </div>
                                        <CardTitle>Anonymous DEX</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">
                                        Trade on our decentralized exchange with no identity requirements. Swap between assets without ever exposing your personal information.
                                    </p>
                                    <div className="mt-6">
                                        <div className="h-2 bg-muted/20 rounded-full w-full overflow-hidden">
                                            <div className="h-full bg-gradient-to-r from-primary to-accent w-full rounded-full"></div>
                                        </div>
                                        <div className="flex justify-between text-xs mt-1">
                                            <span>Privacy Level</span>
                                            <span>100% Anonymous</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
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
                            delay={700}
                        >
                            <Card className="bg-card/80 backdrop-blur-sm border-primary/20 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden relative group">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <CardHeader>
                                    <div className="flex items-center space-x-4">
                                        <div className="bg-primary/10 p-3 rounded-full">
                                            <Lock className="h-8 w-8 text-primary" />
                                        </div>
                                        <CardTitle>Encrypted Messaging</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">
                                        Communicate securely with other users through our end-to-end encrypted messaging system. Coordinate trades with complete privacy.
                                    </p>
                                    <div className="mt-6 grid grid-cols-2 gap-2">
                                        <div className="bg-accent/10 aspect-square rounded-md flex items-center w-full h-10 justify-center relative overflow-hidden">
                                            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 h-full"></div>
                                            <span className="text-xs font-medium">E2E Encryption</span>
                                        </div>
                                        <div className="bg-primary/10 aspect-square rounded-md flex items-center w-full h-10 justify-center relative overflow-hidden">
                                            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 h-full"></div>
                                            <span className="text-xs font-medium">No Message Logs</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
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
                            delay={800}
                        >
                            <Card className="bg-card/80 backdrop-blur-sm border-primary/20 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden relative group">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <CardHeader>
                                    <div className="flex items-center space-x-4">
                                        <div className="bg-primary/10 p-3 rounded-full">
                                            <Globe className="h-8 w-8 text-primary" />
                                        </div>
                                        <CardTitle>Onion Routing</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">
                                        Access our platform via Tor for enhanced anonymity. Our .onion address ensures your connection remains private and untraceable.
                                    </p>
                                    <div className="mt-6">
                                        <div className="flex items-end space-x-1 h-12">
                                            <div className="bg-primary/40 w-4 rounded-t h-4"></div>
                                            <div className="bg-primary/50 w-4 rounded-t h-6"></div>
                                            <div className="bg-primary/60 w-4 rounded-t h-8"></div>
                                            <div className="bg-primary/70 w-4 rounded-t h-5"></div>
                                            <div className="bg-primary/80 w-4 rounded-t h-7"></div>
                                            <div className="bg-primary/90 w-4 rounded-t h-10"></div>
                                            <div className="bg-primary w-4 rounded-t h-12"></div>
                                        </div>
                                        <div className="h-[1px] bg-border mt-0"></div>
                                        <div className="text-xs text-center mt-1 text-muted-foreground">Routing Layers</div>
                                    </div>
                                </CardContent>
                            </Card>
                        </AnimatedContent>
                    </div>

                    <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                        <div className="mt-12 sm:mt-14 md:mt-16 bg-card/50 backdrop-blur-sm border border-primary/10 rounded-lg p-4 sm:p-6 md:p-8">
                            <div className="flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6">
                                <div className="text-center lg:text-left max-w-xl">
                                    <h3 className="text-xl sm:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Ready for Truly Private Finance?</h3>
                                    <p className="mt-2 text-sm sm:text-base text-muted-foreground">
                                        Join FlowLux today and experience cryptocurrency trading with complete anonymity and zero KYC requirements.
                                    </p>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
                                    <a href="/register" className="w-full sm:w-auto">
                                        <button className="w-full sm:w-auto bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-md font-medium text-sm sm:text-base transition-all">
                                            Get Started Anonymously
                                        </button>
                                    </a>
                                    <a href="/login" className="w-full sm:w-auto">
                                        <button className="w-full sm:w-auto bg-transparent border border-primary/30 hover:border-primary/60 text-foreground px-4 sm:px-6 py-2.5 sm:py-3 rounded-md font-medium text-sm sm:text-base transition-all">
                                            Access Account
                                        </button>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </FadeContent>
                </div>
            </div>
        </section>
    );
};

export default LandingEcosystem;