'use client';

import { useState } from 'react';
import { usePaymentsList } from '@/lib/api/hooks';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PaymentsTable } from './payments-table';
import { CreatePaymentDialog } from './create-payment-dialog';
import { Plus, Loader2, RefreshCw, Search, DollarSign } from 'lucide-react';

export function PaymentsPage() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const { data, isLoading, error, refetch, isRefetching } = usePaymentsList({ page, limit });

  // Unwrap API response envelope
  const responseData: any = (data as any)?.data ?? data;
  const rawList: any[] = Array.isArray(responseData)
    ? responseData
    : (responseData?.data ?? []);
  const total = Number(responseData?.total ?? rawList.length ?? 0);
  const totalPages = Math.max(1, Math.ceil(total / limit));

  // Client-side filter for search / status
  const filteredList = rawList.filter((item: any) => {
    const offerStr = String(item.offerId?._id || item.offerId || '').toLowerCase();
    const matchesSearch = !searchTerm || offerStr.includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <DollarSign className="h-6 w-6 text-primary" />
            Talabalar To'lovlari
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Barcha to'lov shartnomalari, to'langan summalar va qarzlar monitoringi
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isRefetching}
            className="gap-1.5"
          >
            <RefreshCw className={`h-4 w-4 ${isRefetching ? 'animate-spin' : ''}`} />
            Yangilash
          </Button>
          <Button onClick={() => setDialogOpen(true)} className="gap-2 bg-primary">
            <Plus className="h-4 w-4" />
            Yangi to'lov
          </Button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Shartnoma ID bo'yicha qidirish..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Status bo'yicha" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Barcha statuslar</SelectItem>
            <SelectItem value="completed">Completed (To'langan)</SelectItem>
            <SelectItem value="pending">Pending (Kutilmoqda)</SelectItem>
            <SelectItem value="overdue">Overdue (Kechikkan)</SelectItem>
            <SelectItem value="refunded">Refunded (Qaytarilgan)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Error state */}
      {error && (
        <Card className="border-destructive/30 bg-destructive/5">
          <CardContent className="p-4 flex items-center justify-between">
            <p className="text-sm text-destructive">
              To'lovlarni yuklashda xatolik yuz berdi: {(error as any)?.message || 'Server xatosi'}
            </p>
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              Qayta urinish
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Table Card */}
      <Card className="border-border/60 shadow-sm">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center p-12 text-muted-foreground">
            <Loader2 className="h-8 w-8 animate-spin text-primary mb-2" />
            <p className="text-sm">To'lovlar yuklanmoqda...</p>
          </div>
        ) : (
          <PaymentsTable
            data={filteredList}
            pagination={{
              page,
              limit,
              total,
              totalPages,
            }}
            onPageChange={setPage}
          />
        )}
      </Card>

      <CreatePaymentDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
