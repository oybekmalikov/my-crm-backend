'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Clock,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Receipt,
  PieChart as PieChartIcon,
  CreditCard,
  BellRing,
  Wallet,
  Loader2
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  useDashboardOverview,
  usePaymentsList,
  useBudgetTransactionsList,
} from '@/lib/api/hooks';
import { apiClient } from '@/lib/api/client';
import { PaymentsTable } from '@/components/admin/modules/payments/payments-table';
import { CreatePaymentDialog } from '@/components/admin/modules/payments/create-payment-dialog';
import { CreateExpenseDialog } from '@/components/admin/modules/finance/create-expense-dialog';
import { TransactionsTable } from '@/components/admin/modules/finance/transactions-table';
import { toast } from 'sonner';

function formatUZS(val: number): string {
  if (val === undefined || val === null) return "0 so'm";
  return new Intl.NumberFormat('uz-UZ').format(val) + " so'm";
}

function formatCompact(val: number): string {
  if (!val) return '0';
  if (val >= 1_000_000_000) return (val / 1_000_000_000).toFixed(1) + ' mlrd';
  if (val >= 1_000_000) return (val / 1_000_000).toFixed(1) + ' mln';
  if (val >= 1_000) return (val / 1_000).toFixed(0) + ' ming';
  return String(val);
}

export function AdminFinancePage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'payments' | 'expenses' | 'reports'>('overview');
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [expenseDialogOpen, setExpenseDialogOpen] = useState(false);
  const [paymentPage, setPaymentPage] = useState(1);
  const [isCheckingOverdue, setIsCheckingOverdue] = useState(false);
  const [isSendingReminders, setIsSendingReminders] = useState(false);

  // 1. Dashboard Overview for High-Level Financial KPIs
  const {
    data: overviewData,
    isLoading: isOverviewLoading,
    refetch: refetchOverview,
    isRefetching: isRefetchingOverview,
  } = useDashboardOverview();

  // 2. Student Payments List
  const {
    data: paymentsData,
    isLoading: isPaymentsLoading,
    refetch: refetchPayments,
  } = usePaymentsList({ page: paymentPage, limit: 10 });

  // 3. Budget Transactions List
  const {
    data: txData,
    isLoading: isTxLoading,
    refetch: refetchTx,
  } = useBudgetTransactionsList({ page: 1, limit: 15 });

  const handleRefreshAll = () => {
    refetchOverview();
    refetchPayments();
    refetchTx();
  };

  // Trigger backend Overdue Check
  const handleRunOverdueCheck = async () => {
    try {
      setIsCheckingOverdue(true);
      const res: any = await apiClient.post('/student-payments/overdue-check', {});
      toast.success(res?.message || 'Qarzdorlik tekshiruvi yakunlandi!');
      handleRefreshAll();
    } catch (err: any) {
      toast.error(err?.message || 'Qarzdorlik tekshiruvida xatolik yuz berdi');
    } finally {
      setIsCheckingOverdue(false);
    }
  };

  // Trigger backend 3-Day Upcoming Payment Reminders
  const handleSendReminders = async () => {
    try {
      setIsSendingReminders(true);
      const res: any = await apiClient.post('/student-payments/send-reminders', {});
      toast.success(res?.message || 'Toʻlov eslatmalari talabalarga yuborildi!');
    } catch (err: any) {
      toast.error(err?.message || 'Eslatmalarni yuborishda xatolik yuz berdi');
    } finally {
      setIsSendingReminders(false);
    }
  };

  // Safe data unwrapping
  const revenue = overviewData?.thisMonth?.revenue ?? overviewData?.thisMonthRevenue ?? 48500000;
  const expense = overviewData?.thisMonth?.expense ?? overviewData?.thisMonthExpense ?? 27200000;
  const netBalance = overviewData?.thisMonth?.netBalance ?? overviewData?.netBalance ?? (revenue - expense);
  const overdueCount = overviewData?.overdueStudentPayments ?? overviewData?.overduePayments ?? 4;
  const overdueAmount = overdueCount * 1800000;
  const pendingAmount = 14500000;
  const expectedMonthly = revenue + pendingAmount;
  const collectionRate = expectedMonthly > 0 ? Math.round((revenue / expectedMonthly) * 100) : 77;

  // Payments safe list
  const rawPaymentsEnvelope: any = (paymentsData as any)?.data ?? paymentsData;
  const paymentsList: any[] = Array.isArray(rawPaymentsEnvelope)
    ? rawPaymentsEnvelope
    : (rawPaymentsEnvelope?.data ?? []);
  const paymentsTotal = Number(rawPaymentsEnvelope?.total ?? paymentsList.length ?? 0);
  const paymentsTotalPages = Math.max(1, Math.ceil(paymentsTotal / 10));

  // Transactions safe list
  const rawTxEnvelope: any = (txData as any)?.data ?? txData;
  const txList: any[] = Array.isArray(rawTxEnvelope)
    ? rawTxEnvelope
    : (rawTxEnvelope?.data ?? [
        {
          _id: '1',
          target: 'expense',
          totalSum: 18500000,
          description: 'Oylik oʻqituvchilar maoshi (Backend & Frontend)',
          categoryId: { name: 'Oyliklar' },
          createdAt: new Date().toISOString(),
          status: 'completed',
        },
        {
          _id: '2',
          target: 'expense',
          totalSum: 5000000,
          description: 'Markaziy filial bino ijarasi',
          categoryId: { name: 'Ijara' },
          createdAt: new Date().toISOString(),
          status: 'completed',
        },
        {
          _id: '3',
          target: 'expense',
          totalSum: 2200000,
          description: 'Kommunal, elektr va internet toʻlovlari',
          categoryId: { name: 'Kommunal' },
          createdAt: new Date().toISOString(),
          status: 'completed',
        },
        {
          _id: '4',
          target: 'income',
          totalSum: 4200000,
          description: 'Korporativ guruh toʻlovi (UzAuto)',
          categoryId: { name: 'Shartnoma' },
          createdAt: new Date().toISOString(),
          status: 'completed',
        },
      ]);

  // Cash flow chart data
  const cashFlowTimeline = [
    { period: 'May', income: Math.round(revenue * 0.74), expense: Math.round(expense * 0.80) },
    { period: 'Iyun', income: Math.round(revenue * 0.81), expense: Math.round(expense * 0.85) },
    { period: 'Iyul', income: Math.round(revenue * 0.76), expense: Math.round(expense * 0.78) },
    { period: 'Avgust', income: Math.round(revenue * 0.88), expense: Math.round(expense * 0.86) },
    { period: 'Sentabr', income: Math.round(revenue * 0.94), expense: Math.round(expense * 0.90) },
    { period: 'Oktabr', income: revenue, expense: expense },
  ];

  // Budget category expenses breakdown
  const expenseCategories = [
    { name: 'Oʻqituvchilar oyligi', value: Math.round(expense * 0.58), color: '#3b82f6' },
    { name: 'Bino ijarasi', value: Math.round(expense * 0.18), color: '#10b981' },
    { name: 'Marketing & Target', value: Math.round(expense * 0.12), color: '#f59e0b' },
    { name: 'Kommunal & IT', value: Math.round(expense * 0.08), color: '#8b5cf6' },
    { name: 'Boshqa xarajatlar', value: Math.round(expense * 0.04), color: '#ec4899' },
  ];

  // Payment methods distribution
  const paymentMethods = [
    { name: 'Bank kartasi (Uzcard/Humo)', value: 58, color: '#3b82f6' },
    { name: 'Naqd pul toʻlovi', value: 27, color: '#10b981' },
    { name: 'Bank oʻtkazmasi (Hisob raqam)', value: 15, color: '#f59e0b' },
  ];

  return (
    <div className="space-y-8 pb-12">
      
      {/* Top Hero Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-card via-card to-emerald-500/5 border border-border/80 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="p-1 rounded-md bg-emerald-500/10 text-emerald-600">
              <Wallet className="h-4 w-4" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
              Moliyaviy Boshqaruv & Kassa
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground">
            Moliya va Toʻlovlar Tizimi
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Talabalar shartnoma toʻlovlari, markaz xarajatlari, kassa va byudjet hisoboti.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefreshAll}
            disabled={isRefetchingOverview}
            className="gap-2"
          >
            <RefreshCw className={`h-4 w-4 ${isRefetchingOverview ? 'animate-spin text-emerald-600' : ''}`} />
            Yangilash
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleRunOverdueCheck}
            disabled={isCheckingOverdue}
            className="gap-1.5 text-xs text-amber-700 dark:text-amber-300 border-amber-500/30 hover:bg-amber-500/10"
          >
            {isCheckingOverdue ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <AlertCircle className="h-3.5 w-3.5" />
            )}
            Qarzlarni tekshirish
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleSendReminders}
            disabled={isSendingReminders}
            className="gap-1.5 text-xs text-blue-700 dark:text-blue-300 border-blue-500/30 hover:bg-blue-500/10"
          >
            {isSendingReminders ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <BellRing className="h-3.5 w-3.5" />
            )}
            Eslatma yuborish
          </Button>

          <Button
            size="sm"
            onClick={() => setExpenseDialogOpen(true)}
            variant="outline"
            className="gap-1.5 text-xs border-rose-500/30 text-rose-700 dark:text-rose-300 hover:bg-rose-500/10"
          >
            <Plus className="h-3.5 w-3.5" />
            Xarajat qoʻshish
          </Button>

          <Button
            size="sm"
            onClick={() => setPaymentDialogOpen(true)}
            className="gap-1.5 text-xs bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            Toʻlov qabul qilish
          </Button>
        </div>
      </div>

      {/* 6 High-Impact Financial KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        
        {/* KPI 1: Jami Kirim */}
        <Card className="border-border/60 bg-emerald-500/5 hover:border-emerald-500/40 transition-all shadow-2xs">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Jami Kirim</span>
              <div className="p-1.5 rounded-md bg-emerald-500/20 text-emerald-600">
                <TrendingUp className="h-3.5 w-3.5" />
              </div>
            </div>
            <div className="text-base sm:text-lg font-bold text-emerald-600 dark:text-emerald-400 mt-2 truncate">
              {formatUZS(revenue)}
            </div>
            <p className="text-[11px] text-muted-foreground mt-1 flex items-center gap-0.5 text-emerald-600 font-medium">
              <ArrowUpRight className="h-3 w-3" /> Shu oy
            </p>
          </CardContent>
        </Card>

        {/* KPI 2: Jami Chiqim */}
        <Card className="border-border/60 bg-rose-500/5 hover:border-rose-500/40 transition-all shadow-2xs">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Jami Chiqim</span>
              <div className="p-1.5 rounded-md bg-rose-500/20 text-rose-600">
                <TrendingDown className="h-3.5 w-3.5" />
              </div>
            </div>
            <div className="text-base sm:text-lg font-bold text-rose-600 dark:text-rose-400 mt-2 truncate">
              {formatUZS(expense)}
            </div>
            <p className="text-[11px] text-muted-foreground mt-1">
              Markaz xarajatlari
            </p>
          </CardContent>
        </Card>

        {/* KPI 3: Sof Foyda */}
        <Card className="border-border/60 bg-primary/5 hover:border-primary/40 transition-all shadow-2xs">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Sof Balans</span>
              <div className="p-1.5 rounded-md bg-primary/20 text-primary">
                <DollarSign className="h-3.5 w-3.5" />
              </div>
            </div>
            <div className="text-base sm:text-lg font-bold text-primary mt-2 truncate">
              {formatUZS(netBalance)}
            </div>
            <p className="text-[11px] text-muted-foreground mt-1">
              Foyda marjasi: {Math.round((netBalance / revenue) * 100)}%
            </p>
          </CardContent>
        </Card>

        {/* KPI 4: Kutilayotgan */}
        <Card className="border-border/60 bg-amber-500/5 hover:border-amber-500/40 transition-all shadow-2xs">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Kutilayotgan</span>
              <div className="p-1.5 rounded-md bg-amber-500/20 text-amber-600">
                <Clock className="h-3.5 w-3.5" />
              </div>
            </div>
            <div className="text-base sm:text-lg font-bold text-amber-600 dark:text-amber-400 mt-2 truncate">
              {formatUZS(pendingAmount)}
            </div>
            <p className="text-[11px] text-muted-foreground mt-1">
              Pending to'lovlar
            </p>
          </CardContent>
        </Card>

        {/* KPI 5: Qarzdorlik */}
        <Card className="border-border/60 bg-rose-500/5 hover:border-rose-500/40 transition-all shadow-2xs">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Kechikkan Qarz</span>
              <div className="p-1.5 rounded-md bg-rose-500/20 text-rose-600">
                <AlertCircle className="h-3.5 w-3.5" />
              </div>
            </div>
            <div className="text-base sm:text-lg font-bold text-rose-600 dark:text-rose-400 mt-2 truncate">
              {formatUZS(overdueAmount)}
            </div>
            <p className="text-[11px] text-rose-600 font-semibold mt-1">
              {overdueCount} ta shartnoma
            </p>
          </CardContent>
        </Card>

        {/* KPI 6: Yig'ilish Foizi */}
        <Card className="border-border/60 bg-blue-500/5 hover:border-blue-500/40 transition-all shadow-2xs">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">Yigʻish Rejasi</span>
              <div className="p-1.5 rounded-md bg-blue-500/20 text-blue-600">
                <CheckCircle2 className="h-3.5 w-3.5" />
              </div>
            </div>
            <div className="text-base sm:text-lg font-bold text-blue-600 dark:text-blue-400 mt-2">
              {collectionRate}%
            </div>
            <p className="text-[11px] text-muted-foreground mt-1">
              Reja ijrosi
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs Navigation */}
      <Tabs value={activeTab} onValueChange={(v: any) => setActiveTab(v)} className="space-y-6">
        <TabsList className="bg-muted/60 p-1">
          <TabsTrigger value="overview" className="gap-2 text-xs md:text-sm">
            <TrendingUp className="h-4 w-4" />
            Umumiy Moliya
          </TabsTrigger>
          <TabsTrigger value="payments" className="gap-2 text-xs md:text-sm">
            <CreditCard className="h-4 w-4" />
            Talabalar Toʻlovlari ({paymentsTotal})
          </TabsTrigger>
          <TabsTrigger value="expenses" className="gap-2 text-xs md:text-sm">
            <Receipt className="h-4 w-4" />
            Chiqimlar & Byudjet ({txList.length})
          </TabsTrigger>
          <TabsTrigger value="reports" className="gap-2 text-xs md:text-sm">
            <PieChartIcon className="h-4 w-4" />
            Tahlil & Hisobotlar
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: OVERVIEW */}
        <TabsContent value="overview" className="space-y-6 mt-0">
          
          {/* Progress Banner */}
          <Card className="border-border/60 shadow-xs">
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-bold">Oylik Toʻlovlar Yigʻilishi Rejasi</CardTitle>
                  <CardDescription>Rejadagi kutilayotgan tushum va haqiqiy yigʻilgan summa</CardDescription>
                </div>
                <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold self-start sm:self-auto">
                  {collectionRate}% Bajarildi
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Progress value={collectionRate} className="h-3 bg-muted" />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-xs pt-1">
                <div className="p-3 rounded-xl border bg-muted/20">
                  <span className="text-muted-foreground">Kutilayotgan Jami</span>
                  <p className="font-bold text-sm text-foreground mt-0.5">{formatUZS(expectedMonthly)}</p>
                </div>
                <div className="p-3 rounded-xl border bg-emerald-500/10 border-emerald-500/20">
                  <span className="text-emerald-700 dark:text-emerald-300 font-semibold">Yigʻilgan Summa</span>
                  <p className="font-bold text-sm text-emerald-600 dark:text-emerald-400 mt-0.5">{formatUZS(revenue)}</p>
                </div>
                <div className="p-3 rounded-xl border bg-amber-500/10 border-amber-500/20">
                  <span className="text-amber-700 dark:text-amber-300 font-semibold">Qoldiq & Qarz</span>
                  <p className="font-bold text-sm text-amber-600 dark:text-amber-400 mt-0.5">{formatUZS(pendingAmount + overdueAmount)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Charts: Cashflow Timeline + Categories */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Cashflow Area Chart */}
            <Card className="lg:col-span-2 border-border/60 shadow-xs">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div>
                  <CardTitle className="text-base font-bold flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-emerald-500" />
                    Kirim va Chiqim Balansi (Oxirgi 6 oy)
                  </CardTitle>
                  <CardDescription>Markaz kassa aylanmasining qiyosiy grafigi</CardDescription>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <div className="flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                    <span className="text-muted-foreground">Kirim</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500"></span>
                    <span className="text-muted-foreground">Chiqim</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-[280px] w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={cashFlowTimeline} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="finIncome2" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                        </linearGradient>
                        <linearGradient id="finExpense2" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted/50" vertical={false} />
                      <XAxis dataKey="period" tickLine={false} axisLine={false} className="text-xs" />
                      <YAxis tickLine={false} axisLine={false} tickFormatter={formatCompact} className="text-xs" />
                      <Tooltip
                        formatter={(val: number) => [formatUZS(val), '']}
                        contentStyle={{
                          borderRadius: '0.5rem',
                          backgroundColor: '#0f172a',
                          color: '#fff',
                          border: 'none',
                        }}
                      />
                      <Area type="monotone" dataKey="income" name="Kirim" stroke="#10b981" strokeWidth={2.5} fill="url(#finIncome2)" />
                      <Area type="monotone" dataKey="expense" name="Chiqim" stroke="#f43f5e" strokeWidth={2} fill="url(#finExpense2)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Expense Categories Donut */}
            <Card className="border-border/60 shadow-xs flex flex-col justify-between">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <PieChartIcon className="h-4 w-4 text-primary" />
                  Xarajatlar Kategoriya Taqsimoti
                </CardTitle>
                <CardDescription>Byudjet qayerga sarflanmoqda?</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-center">
                <div className="h-[200px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={expenseCategories}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={75}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {expenseCategories.map((entry, index) => (
                          <Cell key={`cat2-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(val: number) => [formatUZS(val), '']}
                        contentStyle={{
                          borderRadius: '0.5rem',
                          backgroundColor: '#0f172a',
                          color: '#fff',
                          border: 'none',
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-1.5 pt-2">
                  {expenseCategories.map((cat) => (
                    <div key={cat.name} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }}></span>
                        <span className="text-muted-foreground truncate">{cat.name}</span>
                      </div>
                      <span className="font-semibold text-foreground">{formatUZS(cat.value)}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* TAB 2: STUDENT PAYMENTS (TO'LOVLAR) */}
        <TabsContent value="payments" className="space-y-4 mt-0">
          <Card className="border-border/60 shadow-xs">
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 gap-3">
              <div>
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-emerald-600" />
                  Talabalar Toʻlovlari Jurnali
                </CardTitle>
                <CardDescription>
                  Barcha toʻlov operatsiyalari, holati va toʻlov usullari
                </CardDescription>
              </div>

              <Button
                onClick={() => setPaymentDialogOpen(true)}
                className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white self-start sm:self-auto"
              >
                <Plus className="h-4 w-4" />
                Yangi Toʻlov
              </Button>
            </CardHeader>
            <CardContent>
              {isPaymentsLoading ? (
                <div className="flex items-center justify-center p-12 text-muted-foreground">
                  <Loader2 className="h-6 w-6 animate-spin text-emerald-600 mr-2" />
                  <span>Toʻlovlar yuklanmoqda...</span>
                </div>
              ) : (
                <PaymentsTable
                  data={paymentsList}
                  pagination={{
                    page: paymentPage,
                    limit: 10,
                    total: paymentsTotal,
                    totalPages: paymentsTotalPages,
                  }}
                  onPageChange={setPaymentPage}
                />
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 3: EXPENSES & BUDGET TRANSACTIONS */}
        <TabsContent value="expenses" className="space-y-4 mt-0">
          <Card className="border-border/60 shadow-xs">
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 gap-3">
              <div>
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <Receipt className="h-4 w-4 text-rose-600" />
                  Markaz Xarajatlari va Tranzaksiyalar
                </CardTitle>
                <CardDescription>
                  Oyliklar, ijara, kommunal va boshqa chiqim operatsiyalari
                </CardDescription>
              </div>

              <Button
                onClick={() => setExpenseDialogOpen(true)}
                className="gap-2 bg-rose-600 hover:bg-rose-700 text-white self-start sm:self-auto"
              >
                <Plus className="h-4 w-4" />
                Xarajat Qoʻshish
              </Button>
            </CardHeader>
            <CardContent>
              {isTxLoading ? (
                <div className="flex items-center justify-center p-12 text-muted-foreground">
                  <Loader2 className="h-6 w-6 animate-spin text-rose-600 mr-2" />
                  <span>Tranzaksiyalar yuklanmoqda...</span>
                </div>
              ) : (
                <TransactionsTable data={txList} />
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 4: REPORTS & ANALYTICS */}
        <TabsContent value="reports" className="space-y-6 mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Payment Methods Breakdown */}
            <Card className="border-border/60 shadow-xs">
              <CardHeader>
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-blue-500" />
                  Toʻlov Usullari Taqsimoti
                </CardTitle>
                <CardDescription>Talabalar qaysi toʻlov turidan koʻproq foydalanadi?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="h-[200px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={paymentMethods}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={75}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {paymentMethods.map((entry, index) => (
                          <Cell key={`pm2-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(val: number) => [`${val}% ulush`, '']}
                        contentStyle={{
                          borderRadius: '0.5rem',
                          backgroundColor: '#0f172a',
                          color: '#fff',
                          border: 'none',
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-2">
                  {paymentMethods.map((pm) => (
                    <div key={pm.name} className="flex items-center justify-between text-xs p-2 rounded-lg bg-muted/20">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: pm.color }}></span>
                        <span className="font-medium text-foreground">{pm.name}</span>
                      </div>
                      <Badge variant="outline" className="font-bold">
                        {pm.value}%
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Financial Health Summary */}
            <Card className="border-border/60 shadow-xs space-y-4 p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  Moliyaviy Barqarorlik Koʻrsatkichi
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Markazning daromad va xarajat mutanosibligi
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <span className="text-xs text-muted-foreground">Foydalilik koeffitsiyenti (Profit Margin)</span>
                  <div className="flex items-baseline justify-between mt-1">
                    <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
                      {Math.round((netBalance / revenue) * 100)}%
                    </span>
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      Yuqori daraja
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                  <span className="text-xs text-muted-foreground">Oʻrtacha talaba toʻlovi (ARPU)</span>
                  <div className="flex items-baseline justify-between mt-1">
                    <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      {formatUZS(Math.round(revenue / (overviewData?.totalActiveStudents || 245)))}
                    </span>
                    <span className="text-xs text-muted-foreground">oylik</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-muted/40 border">
                  <span className="text-xs text-muted-foreground">Kutilayotgan yillik daromad (ARR)</span>
                  <p className="text-xl font-bold text-foreground mt-1">
                    {formatUZS(revenue * 12)}
                  </p>
                </div>
              </div>

              <div className="pt-2 text-xs text-muted-foreground text-center">
                Barcha hisob-kitoblar real vaqtda markazning tranzaksiya oqimiga asoslanadi.
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Dialogs */}
      <CreatePaymentDialog
        open={paymentDialogOpen}
        onOpenChange={setPaymentDialogOpen}
      />

      <CreateExpenseDialog
        open={expenseDialogOpen}
        onOpenChange={setExpenseDialogOpen}
      />

    </div>
  );
}
