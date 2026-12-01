import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { budgetTransactionsAPI } from '../modules';
import type { CreateBudgetTransactionDto, PaginationParams } from '../types';
import { toast } from 'sonner';

export const budgetTransactionsQueryKeys = {
  all: () => ['budget-transactions'] as const,
  list: (params?: PaginationParams) =>
    [...budgetTransactionsQueryKeys.all(), 'list', params] as const,
  detail: (id: string | number) =>
    [...budgetTransactionsQueryKeys.all(), 'detail', id] as const,
};

export function useBudgetTransactionsList(params?: PaginationParams) {
  return useQuery({
    queryKey: budgetTransactionsQueryKeys.list(params),
    queryFn: () => budgetTransactionsAPI.getAll(params),
  });
}

export function useCreateBudgetTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateBudgetTransactionDto) =>
      budgetTransactionsAPI.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: budgetTransactionsQueryKeys.all() });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      toast.success('Transaction created successfully');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to create transaction');
    },
  });
}
