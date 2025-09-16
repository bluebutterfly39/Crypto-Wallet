import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BankDetails } from "@/types";
import { Button } from "@/components/ui/button";
import { Copy, Eye, EyeOff } from "lucide-react";
import { useToast } from '@/components/ui/use-toast';
import PasswordVerificationDialog from './PasswordVerificationDialog';
import DepositDialog from './DepositDialog';

interface BankDetailsCardProps {
  bankDetails: BankDetails;
}

const BankDetailsCard: React.FC<BankDetailsCardProps> = ({ bankDetails }) => {
  const { toast } = useToast();
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const [pendingCopy, setPendingCopy] = useState<{ text: string; description: string } | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [pendingAction, setPendingAction] = useState<'reveal' | 'copy' | null>(null);
  const [showDepositDialog, setShowDepositDialog] = useState(false);

  const copyToClipboard = (text: string, description: string) => {
    setPendingCopy({ text, description });
    setPendingAction('copy');

    if (isRevealed === false) {
      setShowPasswordDialog(true);
    } else {
      navigator.clipboard.writeText(text);
      toast({
        title: "Copied to clipboard",
        description: pendingCopy.description,
      });
    }
  };

  const handleToggleReveal = () => {
    if (!isRevealed) {
      setPendingAction('reveal');
      setShowPasswordDialog(true);
    } else {
      setIsRevealed(false);
    }
  };

  const handleVerified = () => {
    if (pendingAction === 'copy' && pendingCopy) {
      navigator.clipboard.writeText(pendingCopy.text);
      toast({
        title: "Copied to clipboard",
        description: pendingCopy.description,
      });
      setPendingCopy(null);
    } else if (pendingAction === 'reveal') {
      setIsRevealed(!isRevealed);
    }
    setPendingAction(null);
  };

  return (
    <>
      <Card className="bg-card/80 [background:linear-gradient(45deg,#172033,theme(colors.slate.800)_50%,#172033)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.slate.600/.48)_80%,_theme(colors.indigo.500)_86%,_theme(colors.indigo.300)_90%,_theme(colors.indigo.500)_94%,_theme(colors.slate.600/.48))_border-box] rounded-2xl border border-transparent animate-border">
        <CardHeader>
          <CardTitle className="flex justify-between items-center">
            Bank Deposit Details
            <Button
              variant="ghost"
              size="icon"
              onClick={handleToggleReveal}
              className="h-8 w-8"
            >
              {isRevealed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </CardTitle>
          <CardDescription>Use these details to deposit funds via bank transfer</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-x-4 gap-y-2">
            <div className="text-sm text-muted-foreground">Bank Name</div>
            <div className="text-sm font-medium flex items-center justify-between">
              <span className={!isRevealed ? "blur-sm select-none" : ""}>
                {bankDetails.bankName}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => copyToClipboard(bankDetails.bankName, "Bank name copied")}
              >
                <Copy className="h-3 w-3" />
              </Button>
            </div>

            <div className="text-sm text-muted-foreground">Account Number</div>
            <div className="text-sm font-medium flex items-center justify-between">
              <span className={!isRevealed ? "blur-sm select-none" : ""}>
                {bankDetails.accountNumber}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => copyToClipboard(bankDetails.accountNumber, "Account number copied")}
              >
                <Copy className="h-3 w-3" />
              </Button>
            </div>

            <div className="text-sm text-muted-foreground">Routing Number</div>
            <div className="text-sm font-medium flex items-center justify-between">
              <span className={!isRevealed ? "blur-sm select-none" : ""}>
                {bankDetails.routingNumber}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => copyToClipboard(bankDetails.routingNumber, "Routing number copied")}
              >
                <Copy className="h-3 w-3" />
              </Button>
            </div>

            <div className="text-sm text-muted-foreground">Reference Code</div>
            <div className="text-sm font-medium flex items-center justify-between font-mono rounded">
              <span className={!isRevealed ? "blur-sm select-none bg-secondary/50" : ""}>
                {bankDetails.referenceCode}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => copyToClipboard(bankDetails.referenceCode, "Reference code copied")}
              >
                <Copy className="h-3 w-3" />
              </Button>
            </div>
          </div>

          <div className="rounded bg-secondary/50 p-3 text-sm">
            <strong>Important:</strong> Always include your unique reference code with your transfer to ensure your deposit is credited to your account.
          </div>

          <Button onClick={() => setShowDepositDialog(true)} className="w-full gradient-bg">
            Make a Deposit
          </Button>
        </CardContent>
      </Card>

      <PasswordVerificationDialog
        open={showPasswordDialog}
        onOpenChange={(open) => {
          setShowPasswordDialog(open);
          if (!open) {
            setPendingAction(null);
            setPendingCopy(null);
          }
        }}
        onVerified={handleVerified}
        description={pendingAction === 'reveal'
          ? "Please enter your password to view sensitive information"
          : "Please enter your password to copy sensitive information"
        }
      />

      <DepositDialog
        open={showDepositDialog}
        onOpenChange={setShowDepositDialog}
      />
    </>
  );
};

export default BankDetailsCard;
