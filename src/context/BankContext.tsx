import React, { createContext, useContext, useState, ReactNode } from 'react';
import { BankDetails } from '@/types';

interface BankContextType {
    bankDetails: BankDetails | null;
    updateBankDetails: (details: BankDetails) => void;
}

const BankContext = createContext<BankContextType | undefined>(undefined);

export const BankProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [bankDetails, setBankDetails] = useState<BankDetails | null>(null);

    const updateBankDetails = (details: BankDetails) => {
        setBankDetails(details);
        // In a real application, you would also persist this to a backend
        localStorage.setItem('bankDetails', JSON.stringify(details));
    };

    // Load bank details from localStorage on initial mount
    React.useEffect(() => {
        const savedDetails = localStorage.getItem('bankDetails');
        if (savedDetails) {
            setBankDetails(JSON.parse(savedDetails));
        }
    }, []);

    return (
        <BankContext.Provider value={{ bankDetails, updateBankDetails }}>
            {children}
        </BankContext.Provider>
    );
};

export const useBank = () => {
    const context = useContext(BankContext);
    if (context === undefined) {
        throw new Error('useBank must be used within a BankProvider');
    }
    return context;
}; 