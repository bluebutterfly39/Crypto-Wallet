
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
  DialogTitle 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { BankDetails } from '@/types';

interface AddBankDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddBank: (bankDetails: BankDetails) => void;
}

const formSchema = z.object({
  bankName: z.string().min(2, { message: 'Bank name must be at least 2 characters.' }),
  accountNumber: z.string().min(8, { message: 'Account number must be at least 8 characters.' }),
  routingNumber: z.string().min(8, { message: 'Routing number must be at least 8 characters.' }),
});

const AddBankDialog: React.FC<AddBankDialogProps> = ({ open, onOpenChange, onAddBank }) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      bankName: '',
      accountNumber: '',
      routingNumber: '',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    // In a real app, this would be a backend call to add the bank
    // Generate a unique reference code for the new bank
    const referenceCode = `REF-${Math.floor(Math.random() * 1000)}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`;
    
    // Create bank details with required properties, ensuring they match the BankDetails interface
    const newBank: BankDetails = {
      bankName: values.bankName,
      accountNumber: values.accountNumber,
      routingNumber: values.routingNumber,
      referenceCode,
    };
    
    onAddBank(newBank);
    toast.success('Bank account added successfully');
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add a New Bank Account</DialogTitle>
          <DialogDescription>
            Enter your bank details below. All information is securely stored.
          </DialogDescription>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="bankName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bank Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter bank name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="accountNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Account Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter account number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="routingNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Routing Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter routing number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit">Add Bank</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default AddBankDialog;
