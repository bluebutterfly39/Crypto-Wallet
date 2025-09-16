import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Link, Navigate } from 'react-router-dom';
import { Home, Menu, X } from 'lucide-react';
import LandingHero from '@/components/landing/LandingHero';
import LandingFeatures from '@/components/landing/LandingFeatures';
import LandingTestimonials from '@/components/landing/LandingTestimonials';
import LandingMarkets from '@/components/landing/LandingMarkets';
import LandingSecuritySection from '@/components/landing/LandingSecuritySection';
import LandingEcosystem from '@/components/landing/LandingEcosystem';
import LandingFooter from '@/components/landing/LandingFooter';
import { useAuth } from '@/context/AuthContext';
import { Package, HelpCircle, Info, Phone, BarChart3, LogOut, LogIn, User } from 'lucide-react';
import LandingAboutUs from '@/components/landing/LandingAboutUs';
import LandingHowToUse from '@/components/landing/LandingHowToUse';
import LandingContactUs from '@/components/landing/LandingContactUs';
import LandingProduct from '@/components/landing/LandingProduct';
import Logo from '@/assets/logo.png';

const LandingPage: React.FC = () => {
    const { user, isLoading, logout } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMobileMenuOpen(false); // Close mobile menu after clicking
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary">
                <div className="animate-pulse-slow">
                    <Link to="/" className="flex items-center">
                        <img
                            src={Logo}
                            alt="logo"
                            className="md:w-28 w-20"
                        />
                    </Link>
                    <p className="text-center mt-2">Loading...</p>
                </div>
            </div>
        );
    }

    const handleLogout = async () => {
        await logout();
    };

    const renderHeader = () => {
        const navLinks = user ? (
            <>
                <span className="text-sm text-muted-foreground hidden sm:inline-block">
                    Welcome, {user.username}
                </span>
                <Link to="/dashboard" className="w-full sm:w-auto">
                    <Button variant="outline" className="w-full sm:w-auto flex items-center justify-center gap-2">
                        <BarChart3 className="h-4 w-4" /> Dashboard
                    </Button>
                </Link>
                <Button variant="ghost" onClick={handleLogout} className="w-full sm:w-auto flex items-center justify-center gap-2">
                    <LogOut className="h-4 w-4" /> Logout
                </Button>
            </>
        ) : (
            <>
                <Link to="/" className="w-full sm:w-auto">
                    <Button variant="ghost" className="w-full sm:w-auto flex items-center justify-center gap-2">
                        <Home className="h-4 w-4" /> Home
                    </Button>
                </Link>
                <Link to="/dashboard" className="w-full sm:w-auto">
                    <Button variant="outline" className="w-full sm:w-auto flex items-center justify-center gap-2">
                        <LogIn className="h-4 w-4" /> Login
                    </Button>
                </Link>
                <Link to="/dashboard" className="w-full sm:w-auto">
                    <Button className="w-full sm:w-auto flex items-center justify-center gap-2">
                        <User className="h-4 w-4" /> Get Started
                    </Button>
                </Link>
            </>
        );

        return (
            <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-b">
                <div className="container px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
                    <div className="flex items-center gap-4 sm:gap-6">
                        <Link to="/" className="flex items-center">
                            <img
                                src={Logo}
                                alt="logo"
                                className="md:w-28 w-20"
                            />
                        </Link>
                        <nav className="hidden md:flex items-center gap-4 lg:gap-8">
                            <button onClick={() => scrollToSection('about-us')} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap">
                                <Info className="h-4 w-4" />
                                <span>About us</span>
                            </button>
                            <button onClick={() => scrollToSection('how-to-use')} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap">
                                <HelpCircle className="h-4 w-4" />
                                <span>How to use</span>
                            </button>
                            <button onClick={() => scrollToSection('product')} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap">
                                <Package className="h-4 w-4" />
                                <span>Product</span>
                            </button>
                            <button onClick={() => scrollToSection('contact-us')} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap">
                                <Phone className="h-4 w-4" />
                                <span>Contact us</span>
                            </button>
                        </nav>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden sm:flex items-center gap-3 lg:gap-4">
                        {navLinks}
                    </div>

                    {/* Mobile Menu Button */}
                    <Button
                        variant="ghost"
                        size="icon"
                        className="sm:hidden -mr-2"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                    >
                        {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </Button>
                </div>

                {/* Mobile Navigation */}
                {isMobileMenuOpen && (
                    <div className="sm:hidden border-t">
                        <div className="container px-4 py-4 space-y-3">
                            <nav className="grid gap-3 py-2">
                                <button onClick={() => scrollToSection('product')} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    <Package className="h-4 w-4" />
                                    <span>Product</span>
                                </button>
                                <button onClick={() => scrollToSection('how-to-use')} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    <HelpCircle className="h-4 w-4" />
                                    <span>How to use</span>
                                </button>
                                <button onClick={() => scrollToSection('about-us')} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    <Info className="h-4 w-4" />
                                    <span>About us</span>
                                </button>
                                <button onClick={() => scrollToSection('contact-us')} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                                    <Phone className="h-4 w-4" />
                                    <span>Contact us</span>
                                </button>
                            </nav>
                            <div className="grid gap-3 pt-2 border-t">
                                {navLinks}
                            </div>
                        </div>
                    </div>
                )}
            </header>
        );
    };

    return (
        <div className="min-h-screen bg-background">
            {renderHeader()}

            <main className="overflow-hidden">
                <div className="space-y-12 sm:space-y-16 md:space-y-20 lg:space-y-24">
                    <LandingHero />
                    <LandingAboutUs />
                    <LandingHowToUse />
                    <LandingFeatures />
                    <LandingProduct />
                    <LandingMarkets />
                    <LandingSecuritySection />
                    <LandingEcosystem />
                    <LandingTestimonials />
                    <LandingContactUs />
                </div>
            </main>

            <LandingFooter />
        </div>
    );
};

export default LandingPage;