import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { budgetsApi, budgetTransactionsApi } from '../api/budgets.api'
import { notify } from '../helpers/notification'

export const BUDGETS_KEY             = 'budgets'
export const BUDGET_TRANSACTIONS_KEY = 'budget-transactions'

export const useBudgets = () =>
  useQuery({ queryKey: [BUDGETS_KEY], queryFn: budgetsApi.getAll })

export const useBudget = (id: string) =>
  useQuery({ queryKey: [BUDGETS_KEY, id], queryFn: () => budgetsApi.getOne(id), enabled: !!id })

export const useUpdateBudget = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => budgetsApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [BUDGETS_KEY] }); notify.success('Budget updated!') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to update budget.'),
  })
}

export const useBudgetTransactions = () =>
  useQuery({ queryKey: [BUDGET_TRANSACTIONS_KEY], queryFn: budgetTransactionsApi.getAll })

export const useCreateBudgetTransaction = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: budgetTransactionsApi.create,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [BUDGET_TRANSACTIONS_KEY] })
      qc.invalidateQueries({ queryKey: [BUDGETS_KEY] })
      notify.success('Transaction recorded!')
    },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to record transaction.'),
  })
}

export const useDeleteBudgetTransaction = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: budgetTransactionsApi.remove,
    onSuccess: () => { qc.invalidateQueries({ queryKey: [BUDGET_TRANSACTIONS_KEY] }); notify.warn('Transaction removed.') },
    onError: (err: any) => notify.error(err?.response?.data?.message ?? 'Failed to delete transaction.'),
  })
}
