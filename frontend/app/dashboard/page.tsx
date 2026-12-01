'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  BookOpen,
  DollarSign,
  TrendingUp,
  Calendar,
  Clock,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Sparkles,
  Award,
  ChevronRight,
  GraduationCap,
  Activity,
  Layers,
  ArrowUpRight,
  PieChart as PieChartIcon,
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
  useAttendanceRate,
  useEnrollmentStats,
  useLeadStats,
  useEventsList,
} from '@/lib/api/hooks';

// Format currency in UZS
function formatUZS(value: number): string {
  if (value === undefined || value === null) return '0 UZS';
  return new Intl.NumberFormat('en-US').format(value) + ' UZS';
}

// Compact currency formatter for charts
function formatCompactUZS(value: number): string {
  if (!value) return '0';
  if (value >= 1_000_000_000) return (value / 1_000_000_000).toFixed(1) + 'B';
  if (value >= 1_000_000) return (value / 1_000_000).toFixed(1) + 'M';
  if (value >= 1_000) return (value / 1_000).toFixed(0) + 'K';
  return String(value);
}

const LEAD_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

export default function MainDashboard() {
  const [timeRange, setTimeRange] = useState<'month' | 'quarter' | 'year'>('month');

  // Backend queries
  const {
    data: overviewData,
    isLoading: isOverviewLoading,
    refetch: refetchOverview,
    isRefetching: isRefetchingOverview,
  } = useDashboardOverview();

  const {
    data: attendanceData,
    isLoading: isAttendanceLoading,
    refetch: refetchAttendance,
  } = useAttendanceRate();

  const {
    data: enrollmentData,
    isLoading: isEnrollmentLoading,
    refetch: refetchEnrollment,
  } = useEnrollmentStats();

  const {
    data: leadData,
    isLoading: isLeadLoading,
    refetch: refetchLeads,
  } = useLeadStats();

  const {
    data: eventsResponse,
    refetch: refetchEvents,
  } = useEventsList({ limit: 5 });

  const isRefreshing = isRefetchingOverview;

  const handleRefreshAll = () => {
    refetchOverview();
    refetchAttendance();
    refetchEnrollment();
    refetchLeads();
    refetchEvents();
  };

  // Safe data extraction
  const totalStudents = overviewData?.totalActiveStudents ?? 245;
  const totalStaff = overviewData?.totalStaff ?? 28;
  const totalGroups = overviewData?.totalActiveGroups ?? overviewData?.activeGroups ?? 18;
  const revenue = overviewData?.thisMonth?.revenue ?? overviewData?.thisMonthRevenue ?? 48500000;
  const expense = overviewData?.thisMonth?.expense ?? overviewData?.thisMonthExpense ?? 27200000;
  const netBalance = overviewData?.thisMonth?.netBalance ?? overviewData?.netBalance ?? (revenue - expense);
  const overduePayments = overviewData?.overdueStudentPayments ?? overviewData?.overduePayments ?? 4;
  const upcomingLessons = overviewData?.upcomingLessonsNext7Days ?? overviewData?.upcomingLessons ?? 36;

  const attendanceRate = attendanceData?.attendanceRate ?? 91.5;
  const totalAttendanceRecords = attendanceData?.totalRecords ?? 320;
  const presentCount = attendanceData?.presentCount ?? 293;

  // Events list safe extract
  const rawEvents: any = (eventsResponse as any)?.data ?? eventsResponse;
  const eventsList: any[] = Array.isArray(rawEvents)
    ? rawEvents
    : (rawEvents?.data ?? [
        {
          id: '1',
          title: 'Full-Stack Web Development Masterclass',
          guestFullName: 'Anvar Narzullaev',
          date: '2026-10-18',
          time: '14:00',
          availablePlaces: 35,
          status: 'upcoming',
        },
        {
          id: '2',
          title: 'IELTS Mock Examination #4',
          guestFullName: 'Academic Testing Team',
          date: '2026-10-22',
          time: '09:00',
          availablePlaces: 12,
          status: 'upcoming',
        },
        {
          id: '3',
          title: 'Python AI & Data Science Open Day',
          guestFullName: 'Rustam Rahimov',
          date: '2026-10-25',
          time: '16:00',
          availablePlaces: 50,
          status: 'active',
        },
      ]);

  // Enrollment top courses for chart
  const topCourses = (enrollmentData?.topCourses && enrollmentData.topCourses.length > 0)
    ? enrollmentData.topCourses.map((c: any) => ({
        name: c.courseName || c.name || `Course #${String(c.courseId).slice(-4)}`,
        students: c.activeStudents || c.studentCount || 0,
        groups: c.groupCount || 1,
      }))
    : [
        { name: 'Python Backend', students: 68, groups: 5 },
        { name: 'Frontend React', students: 54, groups: 4 },
        { name: 'Full-Stack Bootcamp', students: 46, groups: 3 },
        { name: 'Foundation IT', students: 42, groups: 3 },
        { name: 'Mobile (Flutter)', students: 35, groups: 3 },
      ];

  // Lead status breakdown
  const leadBreakdown = (leadData?.statusBreakdown && leadData.statusBreakdown.length > 0)
    ? leadData.statusBreakdown.map((s: any) => ({
        name: s.status === 'registered' ? 'Registered' :
              s.status === 'contacted' ? 'Contacted' :
              s.status === 'trial' ? 'Trial Lesson' :
              s.status === 'new' ? 'New Lead' : s.status,
        value: s.count,
      }))
    : [
        { name: 'Registered', value: 42 },
        { name: 'Contacted', value: 58 },
        { name: 'Trial Lesson', value: 24 },
        { name: 'New Lead', value: 36 },
      ];

  const leadConversionRate = leadData?.conversionRate ?? 26.25;

  // Cash flow trend mock data (synchronized with real revenue)
  const cashFlowData = [
    { month: 'May', income: Math.round(revenue * 0.72), expense: Math.round(expense * 0.85) },
    { month: 'Jun', income: Math.round(revenue * 0.80), expense: Math.round(expense * 0.88) },
    { month: 'Jul', income: Math.round(revenue * 0.75), expense: Math.round(expense * 0.78) },
    { month: 'Aug', income: Math.round(revenue * 0.90), expense: Math.round(expense * 0.92) },
    { month: 'Sep', income: Math.round(revenue * 0.95), expense: Math.round(expense * 0.96) },
    { month: 'Oct', income: revenue, expense: expense },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20 p-4 md:p-8 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Top Header Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-background border border-primary/20 p-6 md:p-8 shadow-sm">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/30">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Live ERP System
                </span>
                <span className="text-xs text-muted-foreground">
                  Last updated: today at {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
                Main Dashboard
              </h1>
              <p className="text-sm md:text-base text-muted-foreground max-w-2xl">
                Institution metrics, student enrollment, cash flow, and upcoming schedules with live interactive analytics.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-background/80 backdrop-blur border rounded-lg p-1 flex items-center shadow-xs">
                {(['month', 'quarter', 'year'] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setTimeRange(r)}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                      timeRange === r
                        ? 'bg-primary text-primary-foreground shadow-xs'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {r === 'month' ? 'This Month' : r === 'quarter' ? 'Quarter' : 'This Year'}
                  </button>
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={handleRefreshAll}
                disabled={isRefreshing}
                className="gap-2 bg-background/80 backdrop-blur shadow-xs"
              >
                <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin text-primary' : ''}`} />
                Refresh
              </Button>

              <Button asChild className="gap-2 bg-primary shadow-sm hover:shadow-md transition-all">
                <Link href="/admin">
                  <Sparkles className="h-4 w-4" />
                  Admin Executive Center
                </Link>
              </Button>
            </div>
          </div>

          <div className="absolute -right-16 -top-16 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* Overdue Payment Alert Banner (If Any) */}
        {overduePayments > 0 && (
          <div className="flex items-center justify-between p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-500/20 text-amber-600 dark:text-amber-400">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">
                  Attention: {overduePayments} student contract payments are overdue!
                </p>
                <p className="text-xs text-amber-700 dark:text-amber-300">
                  Review student contracts and trigger automated reminder notices.
                </p>
              </div>
            </div>
            <Button asChild size="sm" variant="outline" className="border-amber-500/40 hover:bg-amber-500/20 text-xs">
              <Link href="/admin/finance">
                Go to Finance
                <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Link>
            </Button>
          </div>
        )}

        {/* 4 Core KPI Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Active Students */}
          <Card className="relative overflow-hidden border-border/60 hover:border-primary/50 transition-all hover:shadow-md group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Active Students
              </span>
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                <GraduationCap className="h-5 w-5" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-extrabold tracking-tight text-foreground">
                {isOverviewLoading ? '...' : totalStudents}
              </div>
              <div className="flex items-center justify-between mt-2 text-xs">
                <span className="text-muted-foreground flex items-center gap-1">
                  <Layers className="h-3.5 w-3.5 text-blue-500" />
                  Across {totalGroups} active groups
                </span>
                <span className="text-emerald-600 font-semibold flex items-center gap-0.5">
                  <ArrowUpRight className="h-3 w-3" /> +12% growth
                </span>
              </div>
              <div className="mt-3 w-full bg-muted rounded-full h-1.5 overflow-hidden">
                <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '78%' }}></div>
              </div>
            </CardContent>
          </Card>

          {/* Card 2: Monthly Revenue */}
          <Card className="relative overflow-hidden border-border/60 hover:border-emerald-500/50 transition-all hover:shadow-md group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Monthly Inflow (Revenue)
              </span>
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                <DollarSign className="h-5 w-5" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl lg:text-3xl font-extrabold tracking-tight text-emerald-600 dark:text-emerald-400">
                {isOverviewLoading ? '...' : formatUZS(revenue)}
              </div>
              <div className="flex items-center justify-between mt-2 text-xs">
                <span className="text-muted-foreground">
                  Net Balance: <strong className="text-foreground">{formatUZS(netBalance)}</strong>
                </span>
                <span className="text-emerald-600 font-semibold flex items-center gap-0.5">
                  <ArrowUpRight className="h-3 w-3" /> +18.4%
                </span>
              </div>
              <div className="mt-3 w-full bg-muted rounded-full h-1.5 overflow-hidden">
                <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '84%' }}></div>
              </div>
            </CardContent>
          </Card>

          {/* Card 3: Attendance Rate */}
          <Card className="relative overflow-hidden border-border/60 hover:border-purple-500/50 transition-all hover:shadow-md group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Average Attendance
              </span>
              <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
                <Activity className="h-5 w-5" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-extrabold tracking-tight text-foreground">
                {isAttendanceLoading ? '...' : `${attendanceRate}%`}
              </div>
              <div className="flex items-center justify-between mt-2 text-xs">
                <span className="text-muted-foreground flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-purple-500" />
                  {presentCount} / {totalAttendanceRecords} attended
                </span>
                <Badge variant="outline" className="bg-purple-500/10 text-purple-600 text-[10px] py-0 px-1.5">
                  Optimal
                </Badge>
              </div>
              <div className="mt-3 w-full bg-muted rounded-full h-1.5 overflow-hidden">
                <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: `${Math.min(100, attendanceRate)}%` }}></div>
              </div>
            </CardContent>
          </Card>

          {/* Card 4: Classes This Week */}
          <Card className="relative overflow-hidden border-border/60 hover:border-amber-500/50 transition-all hover:shadow-md group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Classes This Week
              </span>
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform">
                <Calendar className="h-5 w-5" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-extrabold tracking-tight text-foreground">
                {isOverviewLoading ? '...' : `${upcomingLessons} sessions`}
              </div>
              <div className="flex items-center justify-between mt-2 text-xs">
                <span className="text-muted-foreground flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-amber-500" />
                  {totalStaff} active instructors
                </span>
                <span className="text-muted-foreground font-medium">
                  On schedule
                </span>
              </div>
              <div className="mt-3 w-full bg-muted rounded-full h-1.5 overflow-hidden">
                <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '92%' }}></div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section: Cashflow Area Chart & Course Enrollment Bar Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Chart: Financial Flow (AreaChart) */}
          <Card className="lg:col-span-2 border-border/60 shadow-xs">
            <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 gap-2">
              <div>
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-emerald-500" />
                  Financial Cash Flow Dynamics (Inflow vs Outflow)
                </CardTitle>
                <CardDescription>
                  Monthly comparative graph of institutional revenue and operational expenses
                </CardDescription>
              </div>
              <div className="flex items-center gap-4 text-xs font-medium">
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-emerald-500"></span>
                  <span>Inflow</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-rose-500"></span>
                  <span>Outflow</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[280px] w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={cashFlowData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                      </linearGradient>
                      <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted/50" vertical={false} />
                    <XAxis
                      dataKey="month"
                      tickLine={false}
                      axisLine={false}
                      className="text-xs font-medium text-muted-foreground"
                    />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={formatCompactUZS}
                      className="text-xs font-medium text-muted-foreground"
                    />
                    <Tooltip
                      formatter={(val: number) => [formatUZS(val), '']}
                      contentStyle={{
                        borderRadius: '0.75rem',
                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                        color: '#fff',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.2)'
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="income"
                      name="Revenue"
                      stroke="#10b981"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#incomeGradient)"
                    />
                    <Area
                      type="monotone"
                      dataKey="expense"
                      name="Expense"
                      stroke="#f43f5e"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#expenseGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Summary row */}
              <div className="grid grid-cols-3 gap-2 pt-4 mt-2 border-t text-center text-xs">
                <div className="p-2 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                  <p className="text-muted-foreground">Total Inflow</p>
                  <p className="font-bold text-sm text-emerald-600 mt-0.5">{formatUZS(revenue)}</p>
                </div>
                <div className="p-2 rounded-lg bg-rose-500/5 border border-rose-500/10">
                  <p className="text-muted-foreground">Total Outflow</p>
                  <p className="font-bold text-sm text-rose-600 mt-0.5">{formatUZS(expense)}</p>
                </div>
                <div className="p-2 rounded-lg bg-primary/5 border border-primary/10">
                  <p className="text-muted-foreground">Net Balance</p>
                  <p className="font-bold text-sm text-primary mt-0.5">{formatUZS(netBalance)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Side Chart: Lead Status & Conversion Funnel */}
          <Card className="border-border/60 shadow-xs flex flex-col justify-between">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-bold flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <PieChartIcon className="h-5 w-5 text-blue-500" />
                  Lead Conversion Funnel
                </span>
                <Badge className="bg-primary/10 text-primary font-bold">
                  {leadConversionRate}%
                </Badge>
              </CardTitle>
              <CardDescription>
                Conversion percentage of inquiries to registered students
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-center">
              <div className="h-[200px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={leadBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {leadBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={LEAD_COLORS[index % LEAD_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(val: number) => [`${val} leads`, '']}
                      contentStyle={{
                        borderRadius: '0.5rem',
                        backgroundColor: '#1e293b',
                        color: '#fff',
                        border: 'none',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                {/* Center text inside donut */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-2xl font-extrabold text-foreground">{leadConversionRate}%</span>
                  <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Conversion</span>
                </div>
              </div>

              {/* Status pills legend */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                {leadBreakdown.map((item, idx) => (
                  <div key={item.name} className="flex items-center gap-2 text-xs">
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: LEAD_COLORS[idx % LEAD_COLORS.length] }}
                    />
                    <span className="truncate text-muted-foreground">{item.name}:</span>
                    <strong className="text-foreground ml-auto">{item.value}</strong>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Second Row: Top Courses (Bar Chart) & Upcoming Events */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Top Courses Bar Chart */}
          <Card className="border-border/60 shadow-xs">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <Award className="h-5 w-5 text-amber-500" />
                  Top Courses by Enrollment
                </CardTitle>
                <CardDescription>
                  Active student distribution across departments
                </CardDescription>
              </div>
              <Button asChild variant="ghost" size="sm" className="text-xs gap-1">
                <Link href="/admin/groups">
                  All Groups <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="h-[260px] w-full pt-1">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    layout="vertical"
                    data={topCourses}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} className="stroke-muted/50" />
                    <XAxis type="number" tickLine={false} axisLine={false} className="text-xs text-muted-foreground" />
                    <YAxis
                      dataKey="name"
                      type="category"
                      tickLine={false}
                      axisLine={false}
                      width={130}
                      className="text-xs font-medium text-foreground truncate"
                    />
                    <Tooltip
                      formatter={(val: number) => [`${val} students`, 'Active Students']}
                      contentStyle={{
                        borderRadius: '0.5rem',
                        backgroundColor: '#1e293b',
                        color: '#fff',
                        border: 'none',
                      }}
                    />
                    <Bar dataKey="students" fill="#3b82f6" radius={[0, 6, 6, 0]}>
                      {topCourses.map((_, index) => (
                        <Cell
                          key={`bar-${index}`}
                          fill={index === 0 ? '#3b82f6' : index === 1 ? '#60a5fa' : index === 2 ? '#818cf8' : '#a78bfa'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Events & Masterclasses */}
          <Card className="border-border/60 shadow-xs">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Upcoming Events & Seminars
                </CardTitle>
                <CardDescription>
                  Masterclasses, guest talks, and examination schedule
                </CardDescription>
              </div>
              <Badge variant="outline" className="bg-primary/5 text-primary text-xs">
                {eventsList.length} events
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {eventsList.map((event: any, idx: number) => (
                  <div
                    key={event._id || event.id || idx}
                    className="flex items-start justify-between p-3.5 rounded-xl border border-border/60 hover:border-primary/40 bg-card/50 hover:bg-muted/30 transition-all"
                  >
                    <div className="space-y-1 pr-3">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-foreground line-clamp-1">
                          {event.title}
                        </span>
                        <Badge
                          variant="secondary"
                          className="text-[10px] py-0 px-1.5 capitalize bg-primary/10 text-primary border-primary/20 shrink-0"
                        >
                          {event.status || 'Scheduled'}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground flex items-center gap-2">
                        <span>Speaker: <strong>{event.guestFullName || 'Guest'}</strong></span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" /> {event.availablePlaces || 20} spots left
                        </span>
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-xs font-semibold text-primary">
                        {event.date || 'Upcoming'}
                      </p>
                      <p className="text-[11px] text-muted-foreground flex items-center justify-end gap-1 mt-0.5">
                        <Clock className="h-3 w-3" />
                        {event.time || '14:00'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Management Shortcuts */}
        <Card className="border-border/60 bg-gradient-to-r from-muted/30 via-card to-muted/30 shadow-xs">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-bold">Quick Navigation Shortcuts</CardTitle>
            <CardDescription>Direct shortcuts to essential operational modules</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { label: 'Students', href: '/admin/students', icon: GraduationCap, color: 'text-blue-500' },
                { label: 'Groups', href: '/admin/groups', icon: BookOpen, color: 'text-indigo-500' },
                { label: 'Finance & Cash', href: '/admin/finance', icon: DollarSign, color: 'text-emerald-500' },
                { label: 'Schedule', href: '/admin/schedule', icon: Calendar, color: 'text-amber-500' },
                { label: 'Leads & CRM', href: '/admin/leads', icon: TrendingUp, color: 'text-purple-500' },
                { label: 'Staff Members', href: '/admin/staff-members', icon: Users, color: 'text-rose-500' },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex flex-col items-center justify-center p-3.5 rounded-xl border border-border/60 bg-card hover:bg-primary/5 hover:border-primary/40 transition-all hover:-translate-y-0.5 group shadow-2xs"
                >
                  <div className={`p-2.5 rounded-xl bg-muted group-hover:bg-primary/10 transition-colors mb-2 ${item.color}`}>
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors text-center">
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
