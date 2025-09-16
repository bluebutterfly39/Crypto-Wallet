
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import StatsCard from '@/components/dashboard/StarsCard';
import { ArrowLeftRight, CreditCard, PieChart, Wallet } from 'lucide-react';
import BalanceOverview from '@/components/dashboard/BalanceOverview';
import PortfolioDistribution from '@/components/dashboard/PortfolioDistribution';
import RecentTransactions from '@/components/dashboard/RecentTransactions';
import QuickActions from '@/components/dashboard/QuickActions';
import RecentActivity from '@/components/dashboard/RecentActivity';
import AnimatedContent from '@/animation/AnimatedContent/AnimatedContent';

const Dashboard: React.FC = () => {

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
      <Navbar />

      <main className="px-4 md:px-6 lg:px-8 py-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-3">
            <DashboardHeader />
            <div className='w-full h-full flex md:flex-row flex-col gap-6'>
              <div className='md:w-[70%] w-full'>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                  <AnimatedContent
                    distance={50}
                    direction="vertical"
                    reverse={false}
                    config={{ tension: 80, friction: 20 }}
                    initialOpacity={0}
                    animateOpacity
                    scale={1.0}
                    threshold={0.2}
                    delay={500}
                  >
                    <StatsCard
                      title="Total Wallets"
                      value="6"
                      change="+2 this month"
                      trend="up"
                      icon={<Wallet size={18} />}
                    />
                  </AnimatedContent>

                  <AnimatedContent
                    distance={50}
                    direction="vertical"
                    reverse={false}
                    config={{ tension: 80, friction: 20 }}
                    initialOpacity={0}
                    animateOpacity
                    scale={1.0}
                    threshold={0.2}
                    delay={700}
                  >
                    <StatsCard
                      title="Transactions"
                      value="128"
                      change="+34% vs. last month"
                      trend="up"
                      icon={<ArrowLeftRight size={18} />}
                    />
                  </AnimatedContent>

                  <AnimatedContent
                    distance={50}
                    direction="vertical"
                    reverse={false}
                    config={{ tension: 80, friction: 20 }}
                    initialOpacity={0}
                    animateOpacity
                    scale={1.0}
                    threshold={0.2}
                    delay={900}
                  >
                    <StatsCard
                      title="Active Cards"
                      value="2"
                      change="No change"
                      trend="neutral"
                      icon={<CreditCard size={18} />}
                    />
                  </AnimatedContent>

                  <AnimatedContent
                    distance={50}
                    direction="vertical"
                    reverse={false}
                    config={{ tension: 80, friction: 20 }}
                    initialOpacity={0}
                    animateOpacity
                    scale={1.0}
                    threshold={0.2}
                    delay={1100}
                  >
                    <StatsCard
                      title="Portfolio Value"
                      value="$9,254"
                      change="-2.3% today"
                      trend="down"
                      icon={<PieChart size={18} />}
                    />
                  </AnimatedContent>

                </div>
                <BalanceOverview />
              </div>
              <div className="md:w-[30%] w-full">
                <PortfolioDistribution />
              </div>
            </div>
          </div>

        </div>

        <div className='w-full h-full flex md:flex-row flex-col gap-6'>
          <div className="md:w-[70%] w-full h-full">
            <RecentTransactions />
          </div>
          <div className="md:w-[30%] w-full flex flex-col gap-6">
            <QuickActions />
            <RecentActivity />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
