import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Copy, Check } from "lucide-react";
import { QRCodeSVG as QRCode } from "qrcode.react";
import { toast } from "sonner";

interface ReceiveDialogProps {
  isOpen: boolean;
  onClose: () => void;
  walletAddress: string;
}

export function ReceiveDialog({ isOpen, onClose, walletAddress }: ReceiveDialogProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(walletAddress);
      setCopied(true);
      toast.success("Address copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error("Failed to copy address");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Receive Crypto</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col items-center space-y-6 p-4">
          <div className="bg-white p-4 rounded-lg">
            <QRCode
              value={walletAddress}
              size={200}
              level="H"
              includeMargin={true}
            />
          </div>
          
          <div className="w-full space-y-2">
            <p className="text-sm text-muted-foreground text-center">
              Your wallet address
            </p>
            <div className="flex gap-2">
              <Input
                value={walletAddress}
                readOnly
                className="font-mono text-sm"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={handleCopyAddress}
                className="shrink-0"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          <p className="text-sm text-muted-foreground text-center">
            Share this address to receive crypto. Make sure you're sending to the correct network.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
