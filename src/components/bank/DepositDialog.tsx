import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useWallet } from '@/context/WalletContext';
import { useToast } from '@/components/ui/use-toast';

interface DepositDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedBankName?: string;
}

const formSchema = z.object({
  fromAccount: z.string({
    required_error: "Please select a source account",
  }),
  amount: z.string()
    .min(1, "Amount is required")
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
      message: "Amount must be a positive number",
    }),
});

type FormValues = z.infer<typeof formSchema>;

const DepositDialog: React.FC<DepositDialogProps> = ({
  open,
  onOpenChange,
  selectedBankName,
}) => {
  const { getAllAccounts, initiateDeposit } = useWallet();
  const { toast } = useToast();
  const [accounts, setAccounts] = React.useState<Array<{
    accountName: string;
    wallets: Array<{
      type: 'BTC' | 'ETH' | 'TRX';
      address: string;
      balance: number;
      usdValue: number;
    }>;
    totalBalanceUSD: number;
  }>>([]);
  const [isLoading, setIsLoading] = React.useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fromAccount: selectedBankName || '',
      amount: '',
    },
  });

  React.useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const fetchedAccounts = await getAllAccounts();
        setAccounts(fetchedAccounts);
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to fetch accounts",
        });
      }
    };

    if (open) {
      fetchAccounts();
    }
  }, [open, getAllAccounts, toast]);

  const onSubmit = async (data: FormValues) => {
    try {
      setIsLoading(true);
      const amount = parseFloat(data.amount);
      await initiateDeposit(amount);
      
      toast({
        title: "Success",
        description: "Deposit initiated successfully",
      });
      
      onOpenChange(false);
      form.reset();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to initiate deposit",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Deposit Funds</DialogTitle>
          <DialogDescription>
            Select an account to deposit funds from and enter the amount.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="fromAccount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>From Account</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select source account" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {accounts.map((account) => (
                        <SelectItem key={account.accountName} value={account.accountName}>
                          {account.accountName} (${account.totalBalanceUSD.toFixed(2)})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Amount (USD)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      placeholder="Enter amount to deposit"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Processing..." : "Deposit"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default DepositDialog;
