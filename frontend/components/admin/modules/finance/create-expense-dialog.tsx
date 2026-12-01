'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCreateBudgetTransaction } from '@/lib/api/hooks';
import { useQueryClient } from '@tanstack/react-query';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

const createExpenseSchema = z.object({
  category: z.string().min(1, 'Kategoriyani tanlang'),
  totalSum: z.coerce.number().min(1000, 'Summa kamida 1,000 boʻlishi kerak'),
  target: z.enum(['expense', 'income']),
  description: z.string().min(2, 'Tavsif kiritilishi shart'),
  status: z.enum(['completed', 'pending']),
});

type CreateExpenseFormValues = z.infer<typeof createExpenseSchema>;

interface CreateExpenseDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateExpenseDialog({ open, onOpenChange }: CreateExpenseDialogProps) {
  const createTx = useCreateBudgetTransaction();
  const queryClient = useQueryClient();

  const form = useForm<CreateExpenseFormValues>({
    resolver: zodResolver(createExpenseSchema),
    defaultValues: {
      category: 'salaries',
      totalSum: 0,
      target: 'expense',
      description: '',
      status: 'completed',
    },
  });

  const onSubmit = async (values: CreateExpenseFormValues) => {
    try {
      // Create transaction via backend API
      await createTx.mutateAsync({
        budgetId: '660000000000000000000001', // General budget ID
        categoryId: values.category,
        totalSum: values.totalSum,
        target: values.target,
        description: values.description,
        createdBy: 'admin',
        status: values.status,
      } as any);

      form.reset();
      onOpenChange(false);
      queryClient.invalidateQueries({ queryKey: ['budget-transactions'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Yangi Moliyaviy Operatsiya (Xarajat / Kirim)</DialogTitle>
          <DialogDescription>
            Markaz byudjetiga yangi xarajat yoki qoʻshimcha daromad qayd etish
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
            
            <FormField
              control={form.control}
              name="target"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Operatsiya turi</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Turni tanlang" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="expense">Chiqim (Xarajat)</SelectItem>
                      <SelectItem value="income">Kirim (Daromad)</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kategoriya</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Kategoriyani tanlang" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="salaries">Oʻqituvchi va xodimlar oyligi</SelectItem>
                      <SelectItem value="rent">Bino va ofis ijarasi</SelectItem>
                      <SelectItem value="utilities">Kommunal va internet xarajatlari</SelectItem>
                      <SelectItem value="marketing">Marketing va reklama</SelectItem>
                      <SelectItem value="software">IT litsenziyalar va dasturiy taʼminot</SelectItem>
                      <SelectItem value="equipment">Jihozlar va kantselyariya</SelectItem>
                      <SelectItem value="other">Boshqa xarajatlar</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="totalSum"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Summa (soʻmda)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="Masalan: 5000000"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tavsif va sabab</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Toʻlov haqida qisqacha maʼlumot..."
                      rows={2}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Holati</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Holatni tanlang" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="completed">Bajarildi (To'langan)</SelectItem>
                      <SelectItem value="pending">Kutilmoqda (Tasdiqlanmagan)</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Bekor qilish
              </Button>
              <Button type="submit" disabled={createTx.isPending}>
                {createTx.isPending ? 'Saqlanmoqda...' : 'Saqlash'}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
