import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { GetMarketData } from '@/api/market/market';
import { Button } from '@/components/ui/button';

interface Token {
  id: string;
  logo: string;
  marketCap: number;
  name: string;
  percentChange1h: number;
  percentChange24h: number;
  percentChange7d: number;
  price: number;
  symbol: string;
  volume24h: number;
}

const Marketplace: React.FC = () => {
  const [tokens, setTokens] = useState<Token[]>([]);
  const [filteredTokens, setFilteredTokens] = useState<Token[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchTokens = async () => {
      setIsLoading(true);
      try {
        const response = await GetMarketData();
        if (response && Array.isArray(response)) {
          setTokens(response);
          setFilteredTokens(response);
        } else {
          console.error('Invalid response format from GetMarketData');
          setTokens([]);
          setFilteredTokens([]);
        }
      } catch (error) {
        console.error('Error fetching market data:', error);
        setTokens([]);
        setFilteredTokens([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTokens();
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredTokens(tokens);
    } else {
      const filtered = tokens.filter(token =>
        token.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        token.symbol.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredTokens(filtered);
    }
    setCurrentPage(1); // Reset to first page when search changes
  }, [searchTerm, tokens]);

  // Calculate pagination values
  const totalPages = Math.ceil(filteredTokens.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTokens = filteredTokens.slice(startIndex, endIndex);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: value < 1 ? 4 : 2,
      maximumFractionDigits: value < 1 ? 4 : 2,
    }).format(value);
  };

  const formatLargeNumber = (value: number) => {
    if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    return formatCurrency(value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
      <Navbar />

      <div className="p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold">Token Marketplace</h1>
              <p className="text-muted-foreground">Explore and track cryptocurrency prices</p>
            </div>
            <div className="w-full md:w-80">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search tokens..."
                  className="pl-8 [background:linear-gradient(45deg,#172033,theme(colors.slate.800)_50%,#172033)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.slate.600/.48)_80%,_theme(colors.indigo.500)_86%,_theme(colors.indigo.300)_90%,_theme(colors.indigo.500)_94%,_theme(colors.slate.600/.48))_border-box] rounded-md border border-transparent animate-border"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          <Card className="p-0.5 [background:linear-gradient(45deg,#172033,theme(colors.slate.800)_50%,#172033)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.slate.600/.48)_80%,_theme(colors.indigo.500)_86%,_theme(colors.indigo.300)_90%,_theme(colors.indigo.500)_94%,_theme(colors.slate.600/.48))_border-box] rounded-md border border-transparent animate-border">
            <CardHeader className="pb-2">
              <CardTitle>Cryptocurrency Rankings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-4 px-2">#</th>
                      <th className="text-left py-4 px-2">Name</th>
                      <th className="text-left py-4 px-2">Category</th>
                      <th className="text-right py-4 px-2">Price</th>
                      <th className="text-right py-4 px-2">1h %</th>
                      <th className="text-right py-4 px-2">24h %</th>
                      <th className="text-right py-4 px-2">7d %</th>
                      <th className="text-right py-4 px-2">Market Cap</th>
                      <th className="text-right py-4 px-2">Volume (24h)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {isLoading ? (
                      Array(10).fill(0).map((_, index) => (
                        <tr key={`skeleton-${index}`} className="border-b">
                          <td className="py-4 px-2"><Skeleton className="h-5 w-6" /></td>
                          <td className="py-4 px-2"><Skeleton className="h-5 w-32" /></td>
                          <td className="py-4 px-2 text-right"><Skeleton className="h-5 w-24 ml-auto" /></td>
                          <td className="py-4 px-2 text-right"><Skeleton className="h-5 w-24 ml-auto" /></td>
                          <td className="py-4 px-2 text-right"><Skeleton className="h-5 w-16 ml-auto" /></td>
                          <td className="py-4 px-2 text-right"><Skeleton className="h-5 w-24 ml-auto" /></td>
                          <td className="py-4 px-2 text-right"><Skeleton className="h-5 w-24 ml-auto" /></td>
                          <td className="py-4 px-2 text-right"><Skeleton className="h-5 w-24 ml-auto" /></td>
                          <td className="py-4 px-2 text-right"><Skeleton className="h-5 w-24 ml-auto" /></td>
                        </tr>
                      ))
                    ) : (
                      currentTokens.map((token, index) => (
                        <tr key={index} className="border-b hover:bg-muted/50 transition-colors">
                          <td className="py-4 px-2">{index + 1}</td>
                          <td className="py-4 px-2">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                                <img src={token.logo} alt="" />
                              </div>
                              <span className="font-medium">{token.name}</span>
                            </div>
                          </td>
                          <td className="py-4 px-2 text-right text-start">{token.symbol}</td>
                          <td className="py-4 px-2 text-right">{formatCurrency(token.price)}</td>
                          <td className={`py-4 px-2 text-right ${token.percentChange1h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {token.percentChange1h >= 0 ? '+' : ''}{token.percentChange1h.toFixed(2)}%
                          </td>
                          <td className={`py-4 px-2 text-right ${token.percentChange24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {token.percentChange24h >= 0 ? '+' : ''}{token.percentChange24h.toFixed(2)}%
                          </td>
                          <td className={`py-4 px-2 text-right ${token.percentChange7d >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {token.percentChange7d >= 0 ? '+' : ''}{token.percentChange7d.toFixed(2)}%
                          </td>
                          <td className="py-4 px-2 text-right">{formatLargeNumber(token.marketCap)}</td>
                          <td className="py-4 px-2 text-right">{formatLargeNumber(token.volume24h)}</td>
                        </tr>
                      ))
                    )}

                    {!isLoading && filteredTokens.length === 0 && (
                      <tr>
                        <td colSpan={8} className="py-8 text-center text-muted-foreground">
                          No tokens found matching your search criteria
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination Controls */}
              {!isLoading && filteredTokens.length > 0 && (
                <div className="flex items-center justify-between mt-4">
                  <div className="text-sm text-muted-foreground">
                    Showing {startIndex + 1} to {Math.min(endIndex, filteredTokens.length)} of {filteredTokens.length} tokens
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <div className="text-sm">
                      Page {currentPage} of {totalPages}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Marketplace;
