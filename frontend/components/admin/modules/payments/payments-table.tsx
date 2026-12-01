'use client';

import { useState } from 'react';
import type { StudentPayment } from '@/lib/api/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Edit, Trash2 } from 'lucide-react';
import { EditPaymentDialog } from './edit-payment-dialog';
import { DeletePaymentDialog } from './delete-payment-dialog';

interface PaymentsTableProps {
  data: StudentPayment[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  onPageChange: (page: number) => void;
}

const statusColors: Record<string, string> = {
  completed: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20 dark:text-emerald-400',
  pending: 'bg-amber-500/10 text-amber-700 border-amber-500/20 dark:text-amber-400',
  overdue: 'bg-rose-500/10 text-rose-700 border-rose-500/20 dark:text-rose-400',
  refunded: 'bg-slate-500/10 text-slate-700 border-slate-500/20 dark:text-slate-400',
};

function formatSum(val: number): string {
  return new Intl.NumberFormat('uz-UZ').format(val || 0) + " so'm";
}

export function PaymentsTable({
  data,
  pagination,
  onPageChange,
}: PaymentsTableProps) {
  const [editingPayment, setEditingPayment] = useState<StudentPayment | null>(null);
  const [deletingPayment, setDeletingPayment] = useState<StudentPayment | null>(null);

  const paymentList: StudentPayment[] = Array.isArray(data)
    ? data
    : ((data as any)?.data || []);

  if (paymentList.length === 0) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        <p className="text-base font-medium">To'lovlar topilmadi</p>
        <p className="text-sm mt-1">Yangi to'lov qo'shish uchun "Add Payment" tugmasini bosing.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Shartnoma / Offer</TableHead>
              <TableHead>Miqdor</TableHead>
              <TableHead>To'lov sanasi</TableHead>
              <TableHead>Turi</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-20 text-right">Amallar</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paymentList.map((payment: any, index: number) => {
              const offerLabel = typeof payment.offerId === 'object' && payment.offerId !== null
                ? payment.offerId._id || payment.offerId.contractNumber || 'Contract'
                : payment.offerId || `#${payment.id || index + 1}`;
              const formattedDate = payment.paymentDate
                ? new Date(payment.paymentDate).toLocaleDateString('uz-UZ')
                : '-';
              const pStatus = (payment.status || 'pending').toLowerCase();

              return (
                <TableRow key={payment._id || payment.id || index}>
                  <TableCell className="font-medium text-xs font-mono">{String(offerLabel).slice(-10)}</TableCell>
                  <TableCell className="font-semibold text-foreground">{formatSum(payment.amount)}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{formattedDate}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize text-xs">
                      {payment.paymentType || 'cash'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={statusColors[pStatus] || 'bg-slate-100 text-slate-800'}>
                      {payment.status || 'pending'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 hover:bg-primary/10 hover:text-primary"
                        onClick={() => setEditingPayment(payment)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:bg-destructive/10"
                        onClick={() => setDeletingPayment(payment)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 border-t">
        <span className="text-xs text-muted-foreground">
          Sahifa {pagination.page} / {Math.max(1, pagination.totalPages)} (Jami: {pagination.total})
        </span>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={pagination.page <= 1}
            onClick={() => onPageChange(pagination.page - 1)}
          >
            Oldingi
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={pagination.page >= pagination.totalPages}
            onClick={() => onPageChange(pagination.page + 1)}
          >
            Keyingi
          </Button>
        </div>
      </div>

      {editingPayment && (
        <EditPaymentDialog
          payment={editingPayment}
          open={!!editingPayment}
          onOpenChange={(open) => !open && setEditingPayment(null)}
        />
      )}

      {deletingPayment && (
        <DeletePaymentDialog
          payment={deletingPayment}
          open={!!deletingPayment}
          onOpenChange={(open) => !open && setDeletingPayment(null)}
        />
      )}
    </div>
  );
}
