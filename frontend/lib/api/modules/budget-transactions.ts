import { apiClient } from '../client';
import type {
  BudgetTransaction,
  CreateBudgetTransactionDto,
  PaginationParams,
} from '../types';

export const budgetTransactionsAPI = {
  // Get all budget transactions with pagination
  getAll: (params?: PaginationParams) =>
    apiClient.get<any>('/budget-transactions', {
      page: params?.page || 1,
      limit: params?.limit || 15,
    }),

  // Get single transaction by ID
  getById: (id: string | number) =>
    apiClient.get<BudgetTransaction>(`/budget-transactions/${id}`),

  // Create new transaction
  create: (data: CreateBudgetTransactionDto) =>
    apiClient.post<BudgetTransaction>('/budget-transactions', data),

  // Update transaction
  update: (id: string | number, data: Partial<CreateBudgetTransactionDto>) =>
    apiClient.patch<BudgetTransaction>(`/budget-transactions/${id}`, data),

  // Delete transaction
  delete: (id: string | number) =>
    apiClient.delete(`/budget-transactions/${id}`),
};
