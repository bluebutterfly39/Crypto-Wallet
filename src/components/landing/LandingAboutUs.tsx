
import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import {
    Shield,
    Lock,
    Globe,
    Code,
    Users,
    ArrowRight
} from 'lucide-react';
import FadeContent from '@/animation/FadeContent/FadeContent';
import AnimatedContent from '@/animation/AnimatedContent/AnimatedContent';

const LandingAboutUs: React.FC = () => {
    return (
        <section id="about-us" className="py-20 bg-gradient-to-br from-background via-background to-secondary/20">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <div className="space-y-2">
                        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                                About No-KYC
                            </h2>
                        </FadeContent>
                        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                                Founded on the principles of financial privacy and freedom
                            </p>
                        </FadeContent>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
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
                        <div className="space-y-6">
                            <h3 className="text-2xl font-bold">Our Mission</h3>
                            <p className="text-muted-foreground">
                                No-KYC was established in 2022 with a clear mission: to defend financial privacy in an increasingly surveilled digital world. We believe that everyone has the right to transact without unnecessary surveillance or restrictions.
                            </p>

                            <div className="pt-4">
                                <h3 className="text-2xl font-bold mb-4">Our Core Values</h3>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="flex items-start space-x-3">
                                        <div className="bg-primary/10 p-2 rounded-full mt-1">
                                            <Shield className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold mb-1">Privacy First</h4>
                                            <p className="text-sm text-muted-foreground">
                                                We believe privacy is a fundamental right, not a privilege.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-3">
                                        <div className="bg-primary/10 p-2 rounded-full mt-1">
                                            <Lock className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold mb-1">Security</h4>
                                            <p className="text-sm text-muted-foreground">
                                                We implement cutting-edge security without compromising privacy.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-3">
                                        <div className="bg-primary/10 p-2 rounded-full mt-1">
                                            <Globe className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold mb-1">Accessibility</h4>
                                            <p className="text-sm text-muted-foreground">
                                                Financial tools should be available to everyone, everywhere.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-3">
                                        <div className="bg-primary/10 p-2 rounded-full mt-1">
                                            <Code className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold mb-1">Open Source</h4>
                                            <p className="text-sm text-muted-foreground">
                                                Transparency in our code ensures trust in our platform.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4">
                                <Link to="/about">
                                    <Button className="gap-2">
                                        Learn More About Us
                                        <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </Link>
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
                        <div className="space-y-8">
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-accent/30 blur-2xl opacity-20 rounded-3xl"></div>
                                <div className="relative bg-card/70 border border-primary/20 p-6 rounded-xl shadow-lg backdrop-blur-sm">
                                    <div className="flex items-center mb-6">
                                        <Users className="h-8 w-8 text-primary mr-4" />
                                        <h3 className="text-xl font-bold">Our Team</h3>
                                    </div>
                                    <p className="text-muted-foreground mb-6">
                                        Our international team consists of privacy advocates, security researchers, and blockchain developers united by the belief in financial freedom.
                                    </p>

                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center">
                                                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">A</div>
                                                <span className="ml-2 font-medium">Anonymous</span>
                                            </div>
                                            <span className="text-sm text-muted-foreground">Founder</span>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center">
                                                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">P</div>
                                                <span className="ml-2 font-medium">Pseudonym</span>
                                            </div>
                                            <span className="text-sm text-muted-foreground">Lead Developer</span>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center">
                                                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">S</div>
                                                <span className="ml-2 font-medium">Satoshi</span>
                                            </div>
                                            <span className="text-sm text-muted-foreground">Security Expert</span>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center">
                                                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">C</div>
                                                <span className="ml-2 font-medium">Cipher</span>
                                            </div>
                                            <span className="text-sm text-muted-foreground">Cryptography Specialist</span>
                                        </div>
                                    </div>

                                    <div className="mt-6 text-sm text-muted-foreground italic">
                                        *Our team members maintain anonymity to protect their privacy and security
                                    </div>
                                </div>
                            </div>
                        </div>
                    </AnimatedContent>
                </div>
            </div>
        </section>
    );
};

export default LandingAboutUs;