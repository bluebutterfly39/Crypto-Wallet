
import React from 'react';
import { useAuth } from '@/context/AuthContext';
import AuthScreen from '@/components/auth/AuthScreen';
import Dashboard from '@/pages/Dashboard';
import { WalletProvider } from '@/context/WalletContext';
import Logo from '@/assets/logo.png'
import { Link } from 'react-router-dom';

const Index: React.FC = () => {
  const { user, isLoading } = useAuth();

  // Show loading indicator while checking auth status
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
          <p className="text-center">Loading...</p>
        </div>
      </div>
    );
  }

  // Show login screen if user is not authenticated
  if (!user) {
    return <AuthScreen />;
  }

  // Show dashboard if user is authenticated
  return (
    <WalletProvider>
      <Dashboard />
    </WalletProvider>
  );
};

export default Index;
