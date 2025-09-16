import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Wallet } from "@/types";
import { AlertTriangle } from "lucide-react";

interface DeleteWalletDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  wallet: Wallet;
  onConfirm: (wallet: Wallet) => void;
}

const DeleteWalletDialog: React.FC<DeleteWalletDialogProps> = ({
  open,
  onOpenChange,
  wallet,
  onConfirm,
}) => {

  const handleConfirm = () => {
    onConfirm(wallet);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-destructive">
            <AlertTriangle className="h-5 w-5" />
            Delete Account
          </DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this account? This action cannot be undone.
            {wallet.balance > 0 && (
              <div className="mt-2 text-destructive">
                Warning: This account has a balance of {wallet.balance} {wallet.type}.
                Please ensure you have backed up your account or transferred the funds before deleting.
              </div>
            )}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button 
            variant="destructive" 
            onClick={handleConfirm}
          >
            Delete Account
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteWalletDialog; 