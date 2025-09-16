import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Menu, User, Wallet, CreditCard, BarChart3, History, Home, LogOut, ChevronDown, BookMarked } from 'lucide-react';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import AnimatedContent from '@/animation/AnimatedContent/AnimatedContent';
import Logo from '@/assets/logo.png';
const Navbar: React.FC = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  const navItems = [
    { name: "Home", path: "/", icon: <Home className="mr-2 h-4 w-4" /> },
    { name: "Dashboard", path: "/dashboard", icon: <BarChart3 className="mr-2 h-4 w-4" /> },
    { name: "My Bank", path: "/bank", icon: <CreditCard className="mr-2 h-4 w-4" /> },
    { name: "My Wallets", path: "/wallets/allWallets", icon: <Wallet className="mr-2 h-4 w-4" /> },
    { name: "Transactions", path: "/transactions", icon: <History className="mr-2 h-4 w-4" /> },
    { name: "Marketplace", path: "/marketplace", icon: <BookMarked className="mr-2 h-4 w-4" /> },
  ];

  return (
    <AnimatedContent
      distance={50}
      direction="vertical"
      reverse={true}
      config={{ tension: 45, friction: 20 }}
      initialOpacity={0.0}
      animateOpacity
      scale={1.0}
      threshold={0.2}
    >
      <div className="sticky top-0 z-30 w-full bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-4">
              <Link to="/" className="flex items-center">
                <img 
                  src={Logo} 
                  alt="logo" 
                  className="md:w-28 w-20"
                />
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden lg:block">
                <NavigationMenu>
                  <NavigationMenuList className="flex flex-wrap gap-1">
                    {navItems.map((item) => (
                      <NavigationMenuItem key={item.name}>
                        <NavigationMenuLink asChild>
                          <Link
                            to={item.path}
                            className="inline-flex h-9 sm:h-10 items-center justify-center rounded-md px-2 sm:px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground transition-colors"
                          >
                            {item.icon}
                            <span className="hidden sm:inline">{item.name}</span>
                          </Link>
                        </NavigationMenuLink>
                      </NavigationMenuItem>
                    ))}
                  </NavigationMenuList>
                </NavigationMenu>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              {/* User info - visible on tablet and up */}
              <div className="hidden sm:flex items-center">
                <span className="text-sm text-muted-foreground truncate max-w-[150px] lg:max-w-[200px] flex items-center cursor-pointer">

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="outline"
                        onClick={logout}
                        className="bg-secondary/50 [background:linear-gradient(45deg,#172033,theme(colors.slate.800)_50%,#172033)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.slate.600/.48)_80%,_theme(colors.indigo.500)_86%,_theme(colors.indigo.300)_90%,_theme(colors.indigo.500)_94%,_theme(colors.slate.600/.48))_border-box] rounded-md border border-transparent animate-border"
                      >
                        <User className="mr-2 h-4 w-4" />
                        {user.username}
                        <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem asChild className="cursor-pointer">
                        <Link to="/profile" className="flex items-center w-full">
                          <User className="mr-2 h-4 w-4" />
                          Profile
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild className="cursor-pointer">
                        <Link to="/bankdetail" className="flex items-center w-full">
                          <CreditCard className="mr-2 h-4 w-4" />
                          Bank Information
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={logout}
                        className="text-red-500 focus:text-red-500 cursor-pointer"
                      >
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </span>
              </div>

              {/* Mobile Menu */}
              <div className="lg:hidden">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon" className="h-9 w-9 sm:h-10 sm:w-10">
                      <Menu className="h-5 w-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <div className="px-2 py-1.5 text-sm text-muted-foreground border-b mb-1">
                      <div className='flex items-center'>
                        <User className="mr-2 h-4 w-4" />
                        {user.username}
                      </div>
                    </div>
                    <DropdownMenuItem asChild className="cursor-pointer">
                      <Link to="/profile" className="flex items-center w-full">
                        <User className="mr-2 h-4 w-4" />
                        Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="cursor-pointer">
                      <Link to="/bankdetail" className="flex items-center w-full">
                        <CreditCard className="mr-2 h-4 w-4" />
                        Bank Information
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    {navItems.map((item) => (
                      <DropdownMenuItem key={item.path} asChild className="cursor-pointer">
                        <Link to={item.path} className="flex items-center w-full">
                          {item.icon}
                          {item.name}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={logout}
                      className="text-red-500 focus:text-red-500 cursor-pointer"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedContent>
  );
};

export default Navbar;