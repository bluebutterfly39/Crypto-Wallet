
import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Shield, Lock, Zap } from 'lucide-react';
import FadeContent from '@/animation/FadeContent/FadeContent';
import AnimatedContent from '@/animation/AnimatedContent/AnimatedContent';

const LandingProduct: React.FC = () => {
    return (
        <section id="product" className="py-20 bg-gradient-to-br from-background to-secondary/20">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <div className="space-y-2">
                        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                                Our Product
                            </h2>
                        </FadeContent>

                        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                                FlowLux offers a suite of privacy-focused crypto tools with zero identity verification
                            </p>
                        </FadeContent>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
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
                        <div className="bg-card/50 rounded-xl p-6 border border-primary/20 shadow-sm hover:shadow-md transition-all duration-300">
                            <div className="mb-4 p-3 bg-primary/10 w-fit rounded-full">
                                <Shield className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Private Wallets</h3>
                            <p className="text-muted-foreground mb-4">
                                Non-custodial wallets with full encryption and zero transaction logging. We never hold your keys.
                            </p>
                            <ul className="space-y-2 mb-6">
                                <li className="flex items-center">
                                    <span className="bg-success/20 p-1 rounded-full mr-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-success"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    </span>
                                    No identity verification
                                </li>
                                <li className="flex items-center">
                                    <span className="bg-success/20 p-1 rounded-full mr-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-success"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    </span>
                                    End-to-end encryption
                                </li>
                                <li className="flex items-center">
                                    <span className="bg-success/20 p-1 rounded-full mr-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-success"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    </span>
                                    Self-custody solution
                                </li>
                            </ul>
                            <Link to="/register">
                                <Button variant="outline" className="w-full">Create Wallet</Button>
                            </Link>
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
                        delay={500}
                    >
                        <div className="bg-card/50 rounded-xl p-6 border border-primary/20 shadow-sm hover:shadow-md transition-all duration-300">
                            <div className="mb-4 p-3 bg-primary/10 w-fit rounded-full">
                                <Zap className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Private Exchange</h3>
                            <p className="text-muted-foreground mb-4">
                                Trade cryptocurrencies anonymously with no KYC process. Fast, secure, and completely private.
                            </p>
                            <ul className="space-y-2 mb-6">
                                <li className="flex items-center">
                                    <span className="bg-success/20 p-1 rounded-full mr-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-success"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    </span>
                                    No verification required
                                </li>
                                <li className="flex items-center">
                                    <span className="bg-success/20 p-1 rounded-full mr-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-success"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    </span>
                                    Near-zero trading fees
                                </li>
                                <li className="flex items-center">
                                    <span className="bg-success/20 p-1 rounded-full mr-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-success"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    </span>
                                    Instant trades
                                </li>
                            </ul>
                            <Link to="/marketplace">
                                <Button className="w-full">Access Exchange</Button>
                            </Link>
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
                        <div className="bg-card/50 rounded-xl p-6 border border-primary/20 shadow-sm hover:shadow-md transition-all duration-300">
                            <div className="mb-4 p-3 bg-primary/10 w-fit rounded-full">
                                <Lock className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Privacy Protocol</h3>
                            <p className="text-muted-foreground mb-4">
                                Our proprietary mixer technology helps ensure your transactions remain completely anonymous.
                            </p>
                            <ul className="space-y-2 mb-6">
                                <li className="flex items-center">
                                    <span className="bg-success/20 p-1 rounded-full mr-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-success"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    </span>
                                    No transaction logs
                                </li>
                                <li className="flex items-center">
                                    <span className="bg-success/20 p-1 rounded-full mr-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-success"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    </span>
                                    Mixing protocol
                                </li>
                                <li className="flex items-center">
                                    <span className="bg-success/20 p-1 rounded-full mr-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-success"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    </span>
                                    Multi-chain support
                                </li>
                            </ul>
                            <Link to="/about">
                                <Button variant="outline" className="w-full">Learn More</Button>
                            </Link>
                        </div>
                    </AnimatedContent>
                </div>
            </div>
        </section>
    );
};

export default LandingProduct;