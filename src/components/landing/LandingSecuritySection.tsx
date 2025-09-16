import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, ShieldCheck, Lock, UserRound } from 'lucide-react';
import FadeContent from '@/animation/FadeContent/FadeContent';
import AnimatedContent from '@/animation/AnimatedContent/AnimatedContent';

const LandingSecuritySection: React.FC = () => {
    return (
        <section className="py-12 sm:py-16 md:py-20 bg-background relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80')] opacity-5 bg-fixed bg-center"></div>
            <div className="container px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2 w-full max-w-[95%] sm:max-w-[90%] md:max-w-[85%] lg:max-w-[900px]">
                        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent py-3 sm:py-4">Privacy-Focused Security</h2>
                        </FadeContent>
                        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                            <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
                                Your anonymity is protected with cutting-edge security technology
                            </p>
                        </FadeContent>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mt-8 sm:mt-10 md:mt-12">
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
                        <Card className="bg-card/80 backdrop-blur-sm border-primary/20 shadow-lg overflow-hidden h-full">
                            <CardContent className="p-4 sm:p-6 md:p-8">
                                <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                                    <div className="bg-primary/10 p-3 sm:p-4 rounded-full shrink-0">
                                        <UserRound className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
                                    </div>
                                    <div className="text-center sm:text-left">
                                        <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">No Identity Verification</h3>
                                        <p className="text-sm sm:text-base text-muted-foreground">
                                            Our platform never requires KYC documentation. Create an account with just an email and password, or use our completely anonymous login options. Your identity remains private, with no government ID, facial recognition, or document uploads ever required.
                                        </p>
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
                        delay={500}
                    >
                        <Card className="bg-card/80 backdrop-blur-sm border-primary/20 shadow-lg overflow-hidden h-full">
                            <CardContent className="p-4 sm:p-6 md:p-8">
                                <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                                    <div className="bg-primary/10 p-3 sm:p-4 rounded-full shrink-0">
                                        <Lock className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
                                    </div>
                                    <div className="text-center sm:text-left">
                                        <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">Zero Data Collection</h3>
                                        <p className="text-sm sm:text-base text-muted-foreground">
                                            We implement minimal data collection practices. Our servers don't log your IP address, and we never track your activities or trading patterns. All transactions are processed through privacy-preserving protocols that maintain your anonymity.
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </AnimatedContent>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:gap-6 md:gap-8 mt-8 sm:mt-10">
                    <AnimatedContent
                        distance={70}
                        direction="vertical"
                        reverse={false}
                        config={{ tension: 80, friction: 20 }}
                        initialOpacity={0}
                        animateOpacity
                        scale={1.0}
                        threshold={0.2}
                        delay={600}
                    >
                        <Card className="bg-card/80 backdrop-blur-sm border-primary/20 shadow-lg overflow-hidden">
                            <CardContent className="p-4 sm:p-6 md:p-8">
                                <div className="flex flex-col items-center gap-4 sm:gap-6">
                                    <div className="bg-primary/10 p-3 sm:p-4 rounded-full">
                                        <ShieldCheck className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
                                    </div>
                                    <div className="text-center w-full max-w-[95%] sm:max-w-[90%] md:max-w-[85%] lg:max-w-3xl mx-auto">
                                        <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3">Censorship-Resistant Architecture</h3>
                                        <p className="text-sm sm:text-base md:text-lg text-muted-foreground">
                                            FlowLux operates on a decentralized infrastructure that's resistant to censorship and regulatory overreach. Our platform uses Tor integration, encrypted communications, and distributed nodes to ensure continuous access regardless of your location or local restrictions.
                                        </p>
                                        <div className="mt-4 sm:mt-6 grid grid-cols-3 gap-2 sm:gap-4">
                                            <div className="bg-muted/30 p-2 sm:p-4 rounded-lg text-center">
                                                <div className="text-xl sm:text-2xl font-bold">100%</div>
                                                <div className="text-[10px] sm:text-xs text-muted-foreground">No KYC</div>
                                            </div>
                                            <div className="bg-muted/30 p-2 sm:p-4 rounded-lg text-center">
                                                <div className="text-xl sm:text-2xl font-bold">0</div>
                                                <div className="text-[10px] sm:text-xs text-muted-foreground">ID Documents</div>
                                            </div>
                                            <div className="bg-muted/30 p-2 sm:p-4 rounded-lg text-center">
                                                <div className="text-xl sm:text-2xl font-bold">24/7</div>
                                                <div className="text-[10px] sm:text-xs text-muted-foreground">Anonymous Access</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </AnimatedContent>
                </div>
            </div>
        </section>
    );
};

export default LandingSecuritySection;