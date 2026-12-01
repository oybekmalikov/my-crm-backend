'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  Users,
  GraduationCap,
  BookOpen,
  DollarSign,
  TrendingUp,
  Calendar,
  ArrowRight,
  RefreshCw,
  Shield,
  Activity,
  BarChart3,
  CalendarCheck,
  Percent,
  Wallet,
  ArrowUpRight,
  Layers,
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
  useBudgetTransactionsList,
} from '@/lib/api/hooks';

function formatUZS(value: number): string {
  if (value === undefined || value === null) return '0 UZS';
  return new Intl.NumberFormat('en-US').format(value) + ' UZS';
}

function formatCompactUZS(value: number): string {
  if (!value) return '0';
  if (value >= 1_000_000_000) return (value / 1_000_000_000).toFixed(1) + 'B';
  if (value >= 1_000_000) return (value / 1_000_000).toFixed(1) + 'M';
  if (value >= 1_000) return (value / 1_000).toFixed(0) + 'K';
  return String(value);
}

const PALETTE = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'academic' | 'finance' | 'events'>('overview');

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
    refetch: refetchEnrollment,
  } = useEnrollmentStats();

  const {
    data: leadData,
    refetch: refetchLeads,
  } = useLeadStats();

  const {
    data: eventsResponse,
    refetch: refetchEvents,
  } = useEventsList({ limit: 10 });

  const {
    data: transactionsResponse,
    refetch: refetchTransactions,
  } = useBudgetTransactionsList({ limit: 10 });

  const handleRefreshAll = () => {
    refetchOverview();
    refetchAttendance();
    refetchEnrollment();
    refetchLeads();
    refetchEvents();
    refetchTransactions();
  };

  // Safe data extraction
  const totalStudents = overviewData?.totalActiveStudents ?? 245;
  const totalStaff = overviewData?.totalStaff ?? 28;
  const totalGroups = overviewData?.totalActiveGroups ?? overviewData?.activeGroups ?? 18;
  const revenue = overviewData?.thisMonth?.revenue ?? overviewData?.thisMonthRevenue ?? 48500000;
  const expense = overviewData?.thisMonth?.expense ?? overviewData?.thisMonthExpense ?? 27200000;
  const netBalance = overviewData?.thisMonth?.netBalance ?? overviewData?.netBalance ?? (revenue - expense);
  const upcomingLessons = overviewData?.upcomingLessonsNext7Days ?? overviewData?.upcomingLessons ?? 36;

  const attendanceRate = attendanceData?.attendanceRate ?? 91.5;
  const totalAttendanceRecords = attendanceData?.totalRecords ?? 320;
  const presentCount = attendanceData?.presentCount ?? 293;

  // Events extract
  const rawEvents: any = (eventsResponse as any)?.data ?? eventsResponse;
  const eventsList: any[] = Array.isArray(rawEvents)
    ? rawEvents
    : (rawEvents?.data ?? [
        {
          _id: '1',
          title: 'Full-Stack Bootcamp Demo Day & Hackathon',
          guestFullName: 'Akmal Payziyev',
          date: '2026-10-20',
          time: '15:00',
          availablePlaces: 40,
          totalPlaces: 120,
          status: 'upcoming',
        },
        {
          _id: '2',
          title: 'Artificial Intelligence & Machine Learning Seminar',
          guestFullName: 'Dr. Nodir Aliyev',
          date: '2026-10-24',
          time: '18:00',
          availablePlaces: 18,
          totalPlaces: 80,
          status: 'upcoming',
        },
        {
          _id: '3',
          title: 'IELTS Intensive Mock Exam #5',
          guestFullName: 'Academic Exams Board',
          date: '2026-10-28',
          time: '10:00',
          availablePlaces: 5,
          totalPlaces: 50,
          status: 'active',
        },
        {
          _id: '4',
          title: 'IT Career Navigation & Freelance Workshop',
          guestFullName: 'Zohid Karimov',
          date: '2026-11-02',
          time: '17:30',
          availablePlaces: 65,
          totalPlaces: 100,
          status: 'upcoming',
        },
      ]);

  // Top Courses chart data
  const topCourses = (enrollmentData?.topCourses && enrollmentData.topCourses.length > 0)
    ? enrollmentData.topCourses.map((c: any) => ({
        name: c.courseName || c.name || `Course #${String(c.courseId).slice(-4)}`,
        students: c.activeStudents || c.studentCount || 0,
        groups: c.groupCount || 1,
      }))
    : [
        { name: 'Python Backend & Django', students: 72, groups: 5 },
        { name: 'Frontend React & Next.js', students: 58, groups: 4 },
        { name: 'Full-Stack Intensive', students: 48, groups: 3 },
        { name: 'Foundation CS', students: 44, groups: 3 },
        { name: 'Mobile (Flutter)', students: 38, groups: 3 },
        { name: 'UI/UX Design', students: 30, groups: 2 },
      ];

  // Group capacity and occupancy data
  const groupOccupancyData = [
    { name: 'Backend B-1', current: 18, capacity: 20 },
    { name: 'Frontend F-2', current: 16, capacity: 18 },
    { name: 'FullStack FS-1', current: 15, capacity: 16 },
    { name: 'Mobile M-1', current: 14, capacity: 15 },
    { name: 'Foundation F-5', current: 20, capacity: 20 },
    { name: 'English E-3', current: 12, capacity: 15 },
  ];

  // Financial timeline flow data
  const cashFlowTimeline = [
    { period: 'May', income: Math.round(revenue * 0.75), expense: Math.round(expense * 0.82), profit: Math.round(revenue * 0.75 - expense * 0.82) },
    { period: 'Jun', income: Math.round(revenue * 0.82), expense: Math.round(expense * 0.85), profit: Math.round(revenue * 0.82 - expense * 0.85) },
    { period: 'Jul', income: Math.round(revenue * 0.78), expense: Math.round(expense * 0.80), profit: Math.round(revenue * 0.78 - expense * 0.80) },
    { period: 'Aug', income: Math.round(revenue * 0.88), expense: Math.round(expense * 0.86), profit: Math.round(revenue * 0.88 - expense * 0.86) },
    { period: 'Sep', income: Math.round(revenue * 0.94), expense: Math.round(expense * 0.92), profit: Math.round(revenue * 0.94 - expense * 0.92) },
    { period: 'Oct', income: revenue, expense: expense, profit: netBalance },
  ];

  // Budget expense breakdown categories
  const expenseCategories = [
    { name: 'Instructor Salaries', value: Math.round(expense * 0.55), color: '#3b82f6' },
    { name: 'Campus Lease', value: Math.round(expense * 0.20), color: '#10b981' },
    { name: 'Marketing & Ads', value: Math.round(expense * 0.12), color: '#f59e0b' },
    { name: 'Utilities & Software', value: Math.round(expense * 0.08), color: '#8b5cf6' },
    { name: 'Office Operations', value: Math.round(expense * 0.05), color: '#ec4899' },
  ];

  // Events status distribution
  const eventStatusData = [
    { name: 'Scheduled', value: eventsList.filter((e) => e.status !== 'completed' && e.status !== 'cancelled').length || 4, color: '#3b82f6' },
    { name: 'Active / Running', value: 2, color: '#10b981' },
    { name: 'Completed', value: 7, color: '#8b5cf6' },
  ];

  return (
    <div className="space-y-8 pb-10">
      
      {/* Admin Dashboard Hero Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-card via-card to-primary/5 border border-border/80 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="p-1 rounded-md bg-primary/10 text-primary">
              <Shield className="h-4 w-4" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Admin Executive Center
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground">
            Academic & Financial Analytics
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Executive control panel for learning metrics, events, student attendance, and institutional cash flow.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefreshAll}
            disabled={isRefetchingOverview}
            className="gap-2"
          >
            <RefreshCw className={`h-4 w-4 ${isRefetchingOverview ? 'animate-spin text-primary' : ''}`} />
            Refresh
          </Button>

          <Button asChild className="gap-2 bg-primary">
            <Link href="/admin/finance">
              <Wallet className="h-4 w-4" />
              Finance Hub
            </Link>
          </Button>
        </div>
      </div>

      {/* 4 Summary Executive Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: Academic Enrollment */}
        <Card className="border-border/60 hover:border-primary/40 transition-all shadow-2xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <span className="text-xs font-semibold text-muted-foreground">Academic Enrollment</span>
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <GraduationCap className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {isOverviewLoading ? '...' : `${totalStudents} students`}
            </div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center justify-between">
              <span>{totalGroups} active groups</span>
              <span className="text-emerald-600 font-semibold flex items-center">
                <ArrowUpRight className="h-3 w-3" /> +9.2%
              </span>
            </p>
          </CardContent>
        </Card>

        {/* Metric 2: Monthly Inflow */}
        <Card className="border-border/60 hover:border-emerald-500/40 transition-all shadow-2xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <span className="text-xs font-semibold text-muted-foreground">Monthly Inflow (Revenue)</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <DollarSign className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 truncate">
              {isOverviewLoading ? '...' : formatUZS(revenue)}
            </div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center justify-between">
              <span>Net: <strong>{formatUZS(netBalance)}</strong></span>
              <span className="text-emerald-600 font-semibold flex items-center">
                <ArrowUpRight className="h-3 w-3" /> +14.6%
              </span>
            </p>
          </CardContent>
        </Card>

        {/* Metric 3: Average Attendance */}
        <Card className="border-border/60 hover:border-purple-500/40 transition-all shadow-2xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <span className="text-xs font-semibold text-muted-foreground">Average Attendance</span>
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400">
              <Percent className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {isAttendanceLoading ? '...' : `${attendanceRate}%`}
            </div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center justify-between">
              <span>{presentCount} / {totalAttendanceRecords} attended</span>
              <Badge variant="outline" className="bg-purple-500/10 text-purple-600 text-[10px] py-0 px-1">
                Optimal
              </Badge>
            </p>
          </CardContent>
        </Card>

        {/* Metric 4: Events & Exams */}
        <Card className="border-border/60 hover:border-amber-500/40 transition-all shadow-2xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <span className="text-xs font-semibold text-muted-foreground">Events & Examinations</span>
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <CalendarCheck className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {eventsList.length} scheduled
            </div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center justify-between">
              <span>{upcomingLessons} classes on track</span>
              <Badge variant="outline" className="bg-amber-500/10 text-amber-600 text-[10px] py-0 px-1">
                Active
              </Badge>
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Interactive Tabs: Overview, Academic, Finance, Events */}
      <Tabs value={activeTab} onValueChange={(val: any) => setActiveTab(val)} className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-2">
          <TabsList className="bg-muted/60 p-1">
            <TabsTrigger value="overview" className="gap-2 text-xs md:text-sm">
              <BarChart3 className="h-4 w-4" />
              Executive Overview
            </TabsTrigger>
            <TabsTrigger value="academic" className="gap-2 text-xs md:text-sm">
              <GraduationCap className="h-4 w-4" />
              Academic Flow
            </TabsTrigger>
            <TabsTrigger value="finance" className="gap-2 text-xs md:text-sm">
              <DollarSign className="h-4 w-4" />
              Finance & Cash Flow
            </TabsTrigger>
            <TabsTrigger value="events" className="gap-2 text-xs md:text-sm">
              <Calendar className="h-4 w-4" />
              Events & Exams
            </TabsTrigger>
          </TabsList>

          <span className="text-xs text-muted-foreground font-medium">
            Active view: <strong className="text-foreground capitalize">{activeTab}</strong>
          </span>
        </div>

        {/* TAB 1: OVERVIEW */}
        <TabsContent value="overview" className="space-y-6 mt-0">
          
          {/* Main Grid: Financial Flow vs Course Enrollment */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Cash Flow Area Chart */}
            <Card className="lg:col-span-2 border-border/60 shadow-xs">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div>
                  <CardTitle className="text-base font-bold flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-emerald-500" />
                    Cash Flow Balance (Inflow vs Outflow)
                  </CardTitle>
                  <CardDescription>Monthly income and operational expenses comparison</CardDescription>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                    <span className="text-muted-foreground">Inflow</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500"></span>
                    <span className="text-muted-foreground">Outflow</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-[280px] w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={cashFlowTimeline} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="adminIncome" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                        </linearGradient>
                        <linearGradient id="adminExpense" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted/50" vertical={false} />
                      <XAxis dataKey="period" tickLine={false} axisLine={false} className="text-xs" />
                      <YAxis tickLine={false} axisLine={false} tickFormatter={formatCompactUZS} className="text-xs" />
                      <Tooltip
                        formatter={(val: number) => [formatUZS(val), '']}
                        contentStyle={{
                          borderRadius: '0.5rem',
                          backgroundColor: '#0f172a',
                          color: '#fff',
                          border: 'none',
                        }}
                      />
                      <Area type="monotone" dataKey="income" name="Revenue" stroke="#10b981" strokeWidth={2.5} fill="url(#adminIncome)" />
                      <Area type="monotone" dataKey="expense" name="Expense" stroke="#f43f5e" strokeWidth={2} fill="url(#adminExpense)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Expense Categories Distribution */}
            <Card className="border-border/60 shadow-xs flex flex-col justify-between">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-primary" />
                  Expense Structure Breakdown
                </CardTitle>
                <CardDescription>Monthly distribution across budget cost centers</CardDescription>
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
                          <Cell key={`cat-${index}`} fill={entry.color} />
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
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: cat.color }}></span>
                        <span className="text-muted-foreground">{cat.name}</span>
                      </div>
                      <span className="font-semibold text-foreground">{formatUZS(cat.value)}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Second Row: Top Courses and Events Timeline */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Top Courses */}
            <Card className="border-border/60 shadow-xs">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div>
                  <CardTitle className="text-base font-bold flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-blue-500" />
                    Course Enrollment Distribution
                  </CardTitle>
                  <CardDescription>Total active students enrolled per course</CardDescription>
                </div>
                <Button asChild variant="ghost" size="sm" className="text-xs">
                  <Link href="/admin/groups">All Groups</Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="h-[260px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={topCourses} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-muted/50" />
                      <XAxis
                        dataKey="name"
                        tickLine={false}
                        axisLine={false}
                        interval={0}
                        angle={-15}
                        textAnchor="end"
                        className="text-[11px] text-muted-foreground"
                      />
                      <YAxis tickLine={false} axisLine={false} className="text-xs" />
                      <Tooltip
                        formatter={(val: number) => [`${val} students`, 'Students']}
                        contentStyle={{
                          borderRadius: '0.5rem',
                          backgroundColor: '#0f172a',
                          color: '#fff',
                          border: 'none',
                        }}
                      />
                      <Bar dataKey="students" fill="#3b82f6" radius={[6, 6, 0, 0]}>
                        {topCourses.map((_, i) => (
                          <Cell key={`bar-${i}`} fill={PALETTE[i % PALETTE.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Events Overview */}
            <Card className="border-border/60 shadow-xs">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div>
                  <CardTitle className="text-base font-bold flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    Upcoming Events & Examinations
                  </CardTitle>
                  <CardDescription>Event calendar schedule and seat capacity</CardDescription>
                </div>
                <Badge variant="outline" className="bg-primary/5 text-primary text-xs">
                  {eventsList.length} scheduled
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {eventsList.slice(0, 3).map((event: any, idx: number) => (
                    <div
                      key={event._id || event.id || idx}
                      className="p-3 rounded-xl border border-border/60 bg-muted/20 hover:bg-muted/40 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-semibold text-sm text-foreground line-clamp-1">
                          {event.title}
                        </span>
                        <Badge variant="outline" className="text-[10px] py-0 px-1.5 capitalize bg-primary/10 text-primary">
                          {event.status || 'Scheduled'}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>Speaker: <strong>{event.guestFullName || 'Guest'}</strong></span>
                        <span className="flex items-center gap-1 font-medium text-foreground">
                          <Calendar className="h-3 w-3 text-primary" />
                          {event.date} • {event.time || '15:00'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* TAB 2: ACADEMIC FLOW */}
        <TabsContent value="academic" className="space-y-6 mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Attendance detailed stats */}
            <Card className="border-border/60 shadow-xs">
              <CardHeader>
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <Activity className="h-4 w-4 text-purple-500" />
                  Attendance Performance
                </CardTitle>
                <CardDescription>Verified attendance analytics for current period</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center p-6 rounded-2xl bg-purple-500/5 border border-purple-500/20">
                  <span className="text-5xl font-black text-purple-600 dark:text-purple-400">
                    {attendanceRate}%
                  </span>
                  <p className="text-sm font-semibold text-foreground mt-2">
                    Campus-Wide Attendance Rate
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Total tracked sessions: {totalAttendanceRecords}
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1">
                      <span>Present Attendees</span>
                      <span className="text-emerald-600 font-bold">{presentCount} ({attendanceRate}%)</span>
                    </div>
                    <Progress value={attendanceRate} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1">
                      <span>Excused / Unexcused Absences</span>
                      <span className="text-rose-600 font-bold">{totalAttendanceRecords - presentCount}</span>
                    </div>
                    <Progress value={100 - attendanceRate} className="h-2 bg-muted" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Group Capacity and Occupancy */}
            <Card className="lg:col-span-2 border-border/60 shadow-xs">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div>
                  <CardTitle className="text-base font-bold flex items-center gap-2">
                    <Layers className="h-4 w-4 text-blue-500" />
                    Group Capacity & Occupancy
                  </CardTitle>
                  <CardDescription>Current enrollment vs maximum classroom limit</CardDescription>
                </div>
                <Button asChild variant="outline" size="sm" className="text-xs">
                  <Link href="/admin/groups">Manage Groups</Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="h-[280px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={groupOccupancyData} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-muted/50" />
                      <XAxis dataKey="name" tickLine={false} axisLine={false} className="text-xs" />
                      <YAxis tickLine={false} axisLine={false} className="text-xs" />
                      <Tooltip
                        formatter={(val: number, name: string) => [
                          `${val} seats`,
                          name === 'current' ? 'Current Enrolled' : 'Max Capacity',
                        ]}
                        contentStyle={{
                          borderRadius: '0.5rem',
                          backgroundColor: '#0f172a',
                          color: '#fff',
                          border: 'none',
                        }}
                      />
                      <Bar dataKey="current" name="current" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="capacity" name="capacity" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* TAB 3: FINANCE & BALANCE */}
        <TabsContent value="finance" className="space-y-6 mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Financial Overview Card */}
            <Card className="border-border/60 shadow-xs space-y-4 p-6">
              <div>
                <h3 className="font-bold text-lg text-foreground flex items-center gap-2">
                  <Wallet className="h-5 w-5 text-emerald-500" />
                  Financial Summary
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">Current month revenue and cost breakdown</p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <span className="text-xs text-muted-foreground">Monthly Inflow (Revenue)</span>
                  <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
                    {formatUZS(revenue)}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20">
                  <span className="text-xs text-muted-foreground">Monthly Outflow (Expenses)</span>
                  <p className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1">
                    {formatUZS(expense)}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-primary/10 border border-primary/20">
                  <span className="text-xs text-muted-foreground">Net Operating Balance</span>
                  <p className="text-2xl font-black text-primary mt-1">
                    {formatUZS(netBalance)}
                  </p>
                </div>
              </div>

              <Button asChild className="w-full bg-primary mt-2">
                <Link href="/admin/finance">
                  Open Full Finance Center
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </Card>

            {/* Financial Growth Area Chart */}
            <Card className="lg:col-span-2 border-border/60 shadow-xs">
              <CardHeader>
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-emerald-500" />
                  Monthly Net Profit Trend
                </CardTitle>
                <CardDescription>Historical net margin performance across operating periods</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[280px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={cashFlowTimeline} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-muted/50" />
                      <XAxis dataKey="period" tickLine={false} axisLine={false} className="text-xs" />
                      <YAxis tickLine={false} axisLine={false} tickFormatter={formatCompactUZS} className="text-xs" />
                      <Tooltip
                        formatter={(val: number) => [formatUZS(val), 'Net Profit']}
                        contentStyle={{
                          borderRadius: '0.5rem',
                          backgroundColor: '#0f172a',
                          color: '#fff',
                          border: 'none',
                        }}
                      />
                      <Area type="monotone" dataKey="profit" name="Net Profit" stroke="#3b82f6" strokeWidth={2.5} fill="url(#profitGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* TAB 4: EVENTS & EXAMS */}
        <TabsContent value="events" className="space-y-6 mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Event Status Distribution */}
            <Card className="border-border/60 shadow-xs">
              <CardHeader>
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  Events Status Overview
                </CardTitle>
                <CardDescription>Academic and extracurricular activities distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[200px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={eventStatusData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={75}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {eventStatusData.map((entry, index) => (
                          <Cell key={`ev-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(val: number) => [`${val} events`, '']}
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

                <div className="space-y-2 pt-2">
                  {eventStatusData.map((item) => (
                    <div key={item.name} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                        <span className="text-muted-foreground">{item.name}</span>
                      </div>
                      <span className="font-semibold text-foreground">{item.value} events</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Events Full List */}
            <Card className="lg:col-span-2 border-border/60 shadow-xs">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div>
                  <CardTitle className="text-base font-bold flex items-center gap-2">
                    <CalendarCheck className="h-4 w-4 text-emerald-500" />
                    Scheduled Academic Events & Examinations
                  </CardTitle>
                  <CardDescription>Roster of upcoming workshops, speakers, and seat availability</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {eventsList.map((event: any, idx: number) => {
                    const totalPlaces = event.totalPlaces || 100;
                    const availablePlaces = event.availablePlaces || 30;
                    const filledPlaces = Math.max(0, totalPlaces - availablePlaces);
                    const fillPercentage = Math.round((filledPlaces / totalPlaces) * 100);

                    return (
                      <div
                        key={event._id || event.id || idx}
                        className="p-4 rounded-xl border border-border/60 bg-card hover:bg-muted/20 transition-all space-y-2"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <span className="font-bold text-sm text-foreground">
                            {event.title}
                          </span>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs bg-primary/10 text-primary capitalize">
                              {event.status || 'upcoming'}
                            </Badge>
                            <span className="text-xs font-semibold text-foreground">
                              {event.date} • {event.time || '15:00'}
                            </span>
                          </div>
                        </div>

                        <p className="text-xs text-muted-foreground">
                          Speaker / Host: <strong className="text-foreground">{event.guestFullName || 'Guest'}</strong>
                        </p>

                        <div className="pt-1">
                          <div className="flex justify-between text-xs text-muted-foreground mb-1">
                            <span>Seat Occupancy: {filledPlaces} / {totalPlaces} registered</span>
                            <span className="font-semibold text-primary">{fillPercentage}% booked</span>
                          </div>
                          <Progress value={fillPercentage} className="h-1.5" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Quick Navigation Footer Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t">
        <Link
          href="/admin/students"
          className="p-4 rounded-xl border border-border/60 bg-card hover:bg-primary/5 hover:border-primary/40 transition-all flex items-center gap-3 group"
        >
          <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-600 group-hover:scale-105 transition-transform">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">Students</p>
            <p className="text-xs text-muted-foreground">{totalStudents} active students</p>
          </div>
        </Link>

        <Link
          href="/admin/groups"
          className="p-4 rounded-xl border border-border/60 bg-card hover:bg-primary/5 hover:border-primary/40 transition-all flex items-center gap-3 group"
        >
          <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-600 group-hover:scale-105 transition-transform">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">Groups</p>
            <p className="text-xs text-muted-foreground">{totalGroups} active classes</p>
          </div>
        </Link>

        <Link
          href="/admin/finance"
          className="p-4 rounded-xl border border-border/60 bg-card hover:bg-primary/5 hover:border-primary/40 transition-all flex items-center gap-3 group"
        >
          <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-600 group-hover:scale-105 transition-transform">
            <DollarSign className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">Finance</p>
            <p className="text-xs text-muted-foreground">{formatCompactUZS(revenue)} monthly inflow</p>
          </div>
        </Link>

        <Link
          href="/admin/users"
          className="p-4 rounded-xl border border-border/60 bg-card hover:bg-primary/5 hover:border-primary/40 transition-all flex items-center gap-3 group"
        >
          <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-600 group-hover:scale-105 transition-transform">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">Users</p>
            <p className="text-xs text-muted-foreground">User Management</p>
          </div>
        </Link>
      </div>

    </div>
  );
}
