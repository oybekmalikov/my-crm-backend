'use client';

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
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

interface TransactionsTableProps {
  data: any[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
  };
}

function formatUZS(value: number): string {
  return new Intl.NumberFormat('uz-UZ').format(value || 0) + " so'm";
}

export function TransactionsTable({ data }: TransactionsTableProps) {
  const transactions: any[] = Array.isArray(data)
    ? data
    : ((data as any)?.data || []);

  if (transactions.length === 0) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        <p className="text-base font-medium">Tranzaksiyalar topilmadi</p>
        <p className="text-sm mt-1">Yangi xarajat qoʻshish uchun "Yangi Chiqim Qo'shish" tugmasini bosing.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Turi</TableHead>
            <TableHead>Tavsif / Maqsad</TableHead>
            <TableHead>Kategoriya</TableHead>
            <TableHead>Summa</TableHead>
            <TableHead>Sana</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((tx: any, idx: number) => {
            const isIncome = tx.target === 'income';
            const categoryName = typeof tx.categoryId === 'object' && tx.categoryId !== null
              ? tx.categoryId.name || 'Umumiy'
              : String(tx.categoryId || 'Byudjet');
            const dateStr = tx.createdAt || tx.date
              ? new Date(tx.createdAt || tx.date).toLocaleDateString('uz-UZ')
              : 'Bugun';

            return (
              <TableRow key={tx._id || tx.id || idx}>
                <TableCell>
                  <div className="flex items-center gap-1.5 font-medium text-xs">
                    {isIncome ? (
                      <span className="flex items-center gap-1 text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-md font-semibold">
                        <ArrowUpRight className="h-3.5 w-3.5" /> Kirim
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-rose-600 bg-rose-500/10 px-2 py-0.5 rounded-md font-semibold">
                        <ArrowDownRight className="h-3.5 w-3.5" /> Chiqim
                      </span>
                    )}
                  </div>
                </TableCell>
                <TableCell className="font-medium text-sm text-foreground max-w-xs truncate">
                  {tx.description || tx.source || 'Operatsiya'}
                </TableCell>
                <TableCell className="text-muted-foreground text-xs capitalize">
                  {categoryName}
                </TableCell>
                <TableCell className={`font-bold text-sm ${isIncome ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {isIncome ? '+' : '-'}{formatUZS(tx.totalSum)}
                </TableCell>
                <TableCell className="text-muted-foreground text-xs">
                  {dateStr}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={`capitalize text-xs ${
                      tx.status === 'completed'
                        ? 'bg-emerald-500/10 text-emerald-700 border-emerald-500/30'
                        : 'bg-amber-500/10 text-amber-700 border-amber-500/30'
                    }`}
                  >
                    {tx.status || 'completed'}
                  </Badge>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
