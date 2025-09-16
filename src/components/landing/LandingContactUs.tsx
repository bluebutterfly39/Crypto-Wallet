
import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    MessageSquare,
    Mail,
    KeyRound,
    AlertCircle,
    Send
} from 'lucide-react';
import FadeContent from '@/animation/FadeContent/FadeContent';
import AnimatedContent from '@/animation/AnimatedContent/AnimatedContent';

const LandingContactUs: React.FC = () => {
    return (
        <section id="contact-us" className="py-20 bg-secondary/10">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <div className="space-y-2">
                        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                                Contact Us Securely
                            </h2>
                        </FadeContent>

                        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                                Reach out through our secure communication channels
                            </p>
                        </FadeContent>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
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
                        <Card className="bg-card/50 border-primary/20">
                            <CardContent className="p-6">
                                <form className="space-y-6">
                                    <div className="space-y-2">
                                        <label htmlFor="username" className="text-sm font-medium">Username or Pseudonym</label>
                                        <Input
                                            id="username"
                                            placeholder="Anonymous"
                                            className="bg-background/50"
                                        />
                                        <p className="text-xs text-muted-foreground">We don't require your real name</p>
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="contact-method" className="text-sm font-medium">Secure Contact Method (Optional)</label>
                                        <Input
                                            id="contact-method"
                                            placeholder="Secure email, Session ID, or other anonymous contact"
                                            className="bg-background/50"
                                        />
                                        <p className="text-xs text-muted-foreground">We recommend using privacy-focused communication methods</p>
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="message" className="text-sm font-medium">Message</label>
                                        <Textarea
                                            id="message"
                                            placeholder="Your message here..."
                                            className="bg-background/50 min-h-[150px]"
                                        />
                                    </div>

                                    <div className="flex items-center gap-2 text-sm text-amber-400">
                                        <AlertCircle className="h-4 w-4" />
                                        <span>Avoid including personally identifiable information</span>
                                    </div>

                                    <Button type="submit" className="w-full gap-2">
                                        Send Secure Message
                                        <Send className="h-4 w-4" />
                                    </Button>
                                </form>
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
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-2xl font-bold mb-4">Secure Communication Options</h3>
                                <p className="text-muted-foreground mb-6">
                                    Choose the communication method that best suits your privacy needs. We support multiple secure channels.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-start gap-4 p-4 bg-card/30 border border-primary/10 rounded-lg">
                                    <div className="bg-primary/10 p-2 rounded-full">
                                        <Mail className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">PGP Encrypted Email</h4>
                                        <p className="text-sm text-muted-foreground mb-2">
                                            Contact us via email with PGP encryption for privacy
                                        </p>
                                        <p className="font-mono text-xs bg-secondary/30 p-2 rounded break-all">
                                            contact@flowlux.onion
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 p-4 bg-card/30 border border-primary/10 rounded-lg">
                                    <div className="bg-primary/10 p-2 rounded-full">
                                        <KeyRound className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">Tor Hidden Service</h4>
                                        <p className="text-sm text-muted-foreground mb-2">
                                            Access our support platform through our Tor hidden service
                                        </p>
                                        <p className="font-mono text-xs bg-secondary/30 p-2 rounded break-all">
                                            flowluxsupport2xmqayved6gdl7dct7htnwyd4w3flyj6kv34yirqd.onion
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4">
                                <h3 className="text-xl font-bold mb-3">Response Times</h3>
                                <p className="text-muted-foreground mb-4">
                                    We typically respond within 24-48 hours. For urgent matters concerning account security, please use the emergency contact option in your account dashboard.
                                </p>
                                <Link to="/contact">
                                    <Button variant="outline">Additional Contact Options</Button>
                                </Link>
                            </div>
                        </div>
                    </AnimatedContent>
                </div>
            </div>
        </section>
    );
};

export default LandingContactUs;