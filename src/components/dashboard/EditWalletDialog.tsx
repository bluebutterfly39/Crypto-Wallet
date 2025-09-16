import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Wallet } from "@/types";

interface EditWalletDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    wallet: Wallet;
    onSave: (updatedWallet: Wallet) => void;
}

const EditWalletDialog: React.FC<EditWalletDialogProps> = ({
    open,
    onOpenChange,
    wallet,
    onSave,
}) => {
    const [name, setName] = useState(wallet.name || '');

    const handleSave = () => {
        const updatedWallet = {
            ...wallet,
            name: name.trim(),
        };

        onSave(updatedWallet);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Edit Account</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                            Name
                        </Label>
                        <Input
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="col-span-3"
                            placeholder="Enter wallet name"
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button onClick={handleSave}>Save Changes</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default EditWalletDialog; 