
import React from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Star } from 'lucide-react';
import FadeContent from '@/animation/FadeContent/FadeContent';
import AnimatedContent from '@/animation/AnimatedContent/AnimatedContent';

const testimonials = [
    {
        name: "Anonymous User",
        role: "Privacy Advocate",
        content: "FlowLux allowed me to trade crypto without compromising my identity. The no-KYC approach is exactly what I was looking for in a platform.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
    },
    {
        name: "Crypto Trader",
        role: "Long-term User",
        content: "I've been using FlowLux for over a year now. The privacy features are unmatched, and I appreciate that I don't have to expose my personal data.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
    },
    {
        name: "Privacy Seeker",
        role: "New User",
        content: "Finally found a platform that respects my right to financial privacy. The interface is intuitive and the privacy coin selection is excellent.",
        rating: 4,
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
    }
];

const LandingTestimonials: React.FC = () => {
    return (
        <section className="py-20">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent py-4">Anonymous User Experiences</h2>
                        </FadeContent>
                        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
                            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                                What our privacy-conscious users say about their experience with FlowLux
                            </p>
                        </FadeContent>
                    </div>
                </div>
                <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3 mt-12">
                    {testimonials.map((testimonial, index) => (
                        <AnimatedContent
                            key={index}
                            distance={70}
                            direction={index % 2 === 0 ? "horizontal" : "vertical"}
                            reverse={index === 0 ? true : false}
                            config={{ tension: 80, friction: 20 }}
                            initialOpacity={0}
                            animateOpacity
                            scale={1.0}
                            threshold={0.2}
                            delay={500}
                        >
                            <Card className="bg-card border-primary/20 shadow-sm hover:shadow-md transition-all duration-300">
                                <CardContent className="pt-6">
                                    <div className="flex items-center mb-4">
                                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mr-4">
                                            <span className="text-xl font-bold text-primary">{testimonial.name.charAt(0)}</span>
                                        </div>
                                        <div>
                                            <p className="font-medium">{testimonial.name}</p>
                                            <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                                        </div>
                                    </div>
                                    <div className="flex mb-2">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                                        ))}
                                        {[...Array(5 - testimonial.rating)].map((_, i) => (
                                            <Star key={i + testimonial.rating} className="h-4 w-4 text-muted" />
                                        ))}
                                    </div>
                                    <p className="text-sm italic">"{testimonial.content}"</p>
                                </CardContent>
                                <CardFooter className="border-t bg-muted/20 py-3">
                                    <p className="text-xs text-muted-foreground">Anonymous FlowLux User</p>
                                </CardFooter>
                            </Card>
                        </AnimatedContent>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LandingTestimonials;