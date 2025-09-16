import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/components/ui/use-toast';

interface PasswordVerificationDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onVerified: () => void;
    description?: string;
}

const PasswordVerificationDialog: React.FC<PasswordVerificationDialogProps> = ({
    open,
    onOpenChange,
    onVerified,
    description = "Please enter your password to verify your identity"
}) => {
    const [password, setPassword] = useState('');
    const { verifyPassword } = useAuth();
    const { toast } = useToast();

    const handleVerify = async () => {
        try {
            const isValid = await verifyPassword(password);
            if (isValid) {
                onVerified();
                onOpenChange(false);
                setPassword('');
            } else {
                toast({
                    variant: "destructive",
                    title: "Verification Failed",
                    description: "Invalid password. Please try again.",
                });
            }
        } catch (error) {
            console.error('Password verification error:', error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to verify password. Please try again.",
            });
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px] bg-card border-border">
                <DialogHeader>
                    <DialogTitle>Verify Identity</DialogTitle>
                    <DialogDescription>
                        {description}
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="bg-secondary/50"
                            placeholder="Enter your password"
                        />
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button onClick={handleVerify} className="gradient-bg">
                        Verify
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default PasswordVerificationDialog; 