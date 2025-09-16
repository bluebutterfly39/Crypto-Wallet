
import React from 'react';
import { useAuth } from "@/context/AuthContext";
import { useWallet } from "@/context/WalletContext";
import BlurText from '@/animation/BlurText/BlurText';

const DashboardHeader: React.FC = () => {
  const { user } = useAuth();
  const { totalBalanceUSD, isLoading, refreshWallets } = useWallet();
  
  const formattedBalance = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(totalBalanceUSD);

  return (
    <div className="flex flex-col md:flex-row w-full justify-between items-start md:items-center mb-6 gap-4">
      <div>
        <BlurText
          text={`Welcome Back, ${user?.username}!`}
          delay={70}
          animateBy="letters"
          direction="top"
          className="md:text-4xl text-2xl font-bold mb-4"
        />
        {/* <div className="flex items-center gap-2 mt-2">
          <p className="text-xl font-medium">Total Balance:</p>
          <p className="text-2xl font-bold gradient-text">{formattedBalance}</p>
          <Button 
            variant="outline" 
            size="icon" 
            onClick={refreshWallets}
            disabled={isLoading}
            className="h-8 w-8"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          </Button>
        </div> */}
      </div>
    </div>
  );
};

export default DashboardHeader;
