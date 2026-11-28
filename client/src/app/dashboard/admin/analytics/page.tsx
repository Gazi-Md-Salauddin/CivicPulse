
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  BarChart3,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Download,
  Loader2,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Users,
  XCircle,
} from "lucide-react";

import {
  getAnalyticsOverview,
  getIssueAnalytics,
  getDepartmentAnalytics,
  getIssueTrends,
  getStaffPerformance,
  type AnalyticsFilters,
  type AnalyticsOverview,
  type IssueAnalytics,
  type DepartmentAnalytics,
  type IssueTrend,
  type StaffPerformance,
} from "@/services/adminAnalytics.service";

type GroupBy = "day" | "week" | "month";

const today = new Date();
const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);

const formatDate = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const initialFilters: AnalyticsFilters = {
  startDate: formatDate(firstDay),
  endDate: formatDate(today),
};

const statusConfig: Record<
  string,
  { label: string; color: string; bg: string }
> = {
  pending: {
    label: "Pending",
    color: "bg-amber-500",
    bg: "bg-amber-50 text-amber-700",
  },
  submitted: {
    label: "Submitted",
    color: "bg-amber-500",
    bg: "bg-amber-50 text-amber-700",
  },
  under_review: {
    label: "Under Review",
    color: "bg-blue-500",
    bg: "bg-blue-50 text-blue-700",
  },
  assigned: {
    label: "Assigned",
    color: "bg-violet-500",
    bg: "bg-violet-50 text-violet-700",
  },
  in_progress: {
    label: "In Progress",
    color: "bg-orange-500",
    bg: "bg-orange-50 text-orange-700",
  },
  resolved: {
    label: "Resolved",
    color: "bg-emerald-500",
    bg: "bg-emerald-50 text-emerald-700",
  },
  closed: {
    label: "Closed",
    color: "bg-teal-500",
    bg: "bg-teal-50 text-teal-700",
  },
  rejected: {
    label: "Rejected",
    color: "bg-red-500",
    bg: "bg-red-50 text-red-700",
  },
};

const numberFormat = (value: number | null | undefined) =>
  (value ?? 0).toLocaleString();

export default function AdminAnalyticsPage() {
  const [filters, setFilters] =
    useState<AnalyticsFilters>(initialFilters);

  const [groupBy, setGroupBy] = useState<GroupBy>("day");

  const [overview, setOverview] =
    useState<AnalyticsOverview | null>(null);

  const [issues, setIssues] = useState<IssueAnalytics[]>([]);
  const [departments, setDepartments] =
    useState<DepartmentAnalytics[]>([]);
  const [trends, setTrends] = useState<IssueTrend[]>([]);
  const [staff, setStaff] = useState<StaffPerformance[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAnalytics = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [overviewData, issueData, departmentData, trendData, staffData] =
        await Promise.all([
          getAnalyticsOverview(filters),
          getIssueAnalytics(filters),
          getDepartmentAnalytics(filters),
          getIssueTrends(filters, groupBy),
          getStaffPerformance(filters),
        ]);

      setOverview(overviewData);
      setIssues(issueData);
      setDepartments(departmentData);
      setTrends(trendData);
      setStaff(staffData);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load analytics."
      );
    } finally {
      setLoading(false);
    }
  }, [filters, groupBy]);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  const updateFilter = (
    field: keyof AnalyticsFilters,
    value: string
  ) => {
    setFilters((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleExport = () => {
    if (!overview) return;

    const rows = [
      ["Metric", "Value"],
      ["Total Issues", overview.issues.total_issues],
      ["Submitted Issues", overview.issues.submitted_issues],
      ["Under Review", overview.issues.under_review_issues],
      ["Assigned", overview.issues.assigned_issues],
      ["In Progress", overview.issues.in_progress_issues],
      ["Resolved", overview.issues.resolved_issues],
      ["Closed", overview.issues.closed_issues],
      ["Rejected", overview.issues.rejected_issues],
      ["Unique Reporters", overview.issues.unique_reporters],
      ["Total Users", overview.users.total_users],
      ["Active Users", overview.users.active_users],
      ["Total Departments", overview.departments.total_departments],
    ];

    const csv = rows
      .map((row) =>
        row
          .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "civicpulse-analytics.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const totalStatusIssues = issues.reduce(
    (sum, item) => sum + item.total,
    0
  );

  const maximumTrend = Math.max(
    1,
    ...trends.map((item) => item.total_issues)
  );

  if (loading && !overview) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <RefreshCw
            size={36}
            className="mx-auto animate-spin text-teal-700"
          />
          <p className="mt-4 text-sm font-medium text-slate-600">
            Loading analytics...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-container space-y-7">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-teal-700">
              <BarChart3 size={18} />
              Admin Dashboard
            </div>

            <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Analytics & Reports
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Monitor civic issues, departments, users and staff performance.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={fetchAnalytics}
              disabled={loading}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <button
              onClick={handleExport}
              disabled={!overview}
              className="flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:opacity-50"
            >
              <Download size={16} />
              Export CSV
            </button>
          </div>
        </div>

        {/* Date Filters */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-2 font-semibold text-slate-800">
                <CalendarDays size={18} className="text-teal-700" />
                Report Period
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Select a date range to filter analytics.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:flex">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Start Date
                </label>
                <input
                  type="date"
                  value={filters.startDate}
                  max={filters.endDate}
                  onChange={(e) =>
                    updateFilter("startDate", e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                  End Date
                </label>
                <input
                  type="date"
                  value={filters.endDate}
                  min={filters.startDate}
                  max={formatDate(today)}
                  onChange={(e) =>
                    updateFilter("endDate", e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600"
                />
              </div>

              <button
                onClick={() => setFilters(initialFilters)}
                className="self-end rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                This Month
              </button>
            </div>
          </div>
        </section>

        {/* Error */}
        {error && (
          <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={20} />
            <span>{error}</span>
            <button
              onClick={fetchAnalytics}
              className="ml-auto font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        {loading && overview && (
          <div className="flex items-center gap-2 text-sm text-teal-700">
            <RefreshCw size={16} className="animate-spin" />
            Updating analytics...
          </div>
        )}

        {overview && (
          <>
            {/* Issue Statistics */}
            <section>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-bold text-slate-900">
                  Issue Overview
                </h2>
                <span className="text-xs text-slate-500">
                  Selected period
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                  title="Total Issues"
                  value={overview.issues.total_issues}
                  icon={<Activity size={21} />}
                  color="teal"
                />

                <StatCard
                  title="Submitted"
                  value={overview.issues.submitted_issues}
                  icon={<Clock3 size={21} />}
                  color="amber"
                />

                <StatCard
                  title="In Progress"
                  value={overview.issues.in_progress_issues}
                  icon={<TrendingUp size={21} />}
                  color="blue"
                />

                <StatCard
                  title="Resolved"
                  value={overview.issues.resolved_issues}
                  icon={<CheckCircle2 size={21} />}
                  color="green"
                />
              </div>
            </section>

            {/* Other Statistics */}
            <section>
              <h2 className="mb-4 font-bold text-slate-900">
                Platform Overview
              </h2>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                  title="Total Users"
                  value={overview.users.total_users}
                  icon={<Users size={21} />}
                  color="blue"
                />

                <StatCard
                  title="Active Users"
                  value={overview.users.active_users}
                  icon={<ShieldCheck size={21} />}
                  color="green"
                />

                <StatCard
                  title="Departments"
                  value={overview.departments.total_departments}
                  icon={<Building2 size={21} />}
                  color="purple"
                />

                <StatCard
                  title="Unique Reporters"
                  value={overview.issues.unique_reporters}
                  icon={<Users size={21} />}
                  color="teal"
                />
              </div>
            </section>

            {/* Priority */}
            <section className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-red-100 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-red-50 p-3 text-red-600">
                    <AlertTriangle size={22} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">
                      Critical Priority Issues
                    </p>
                    <p className="mt-1 text-2xl font-bold text-slate-900">
                      {overview.issues.critical_issues === null
                        ? "N/A"
                        : numberFormat(overview.issues.critical_issues)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-orange-100 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-orange-50 p-3 text-orange-600">
                    <AlertTriangle size={22} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">
                      High Priority Issues
                    </p>
                    <p className="mt-1 text-2xl font-bold text-slate-900">
                      {overview.issues.high_priority_issues === null
                        ? "N/A"
                        : numberFormat(overview.issues.high_priority_issues)}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Status + User Distribution */}
            <section className="grid gap-5 xl:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-5">
                  <h2 className="font-bold text-slate-900">
                    Issue Status Distribution
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Breakdown of reported issues by status.
                  </p>
                </div>

                <div className="space-y-4">
                  {issues.map((item) => {
                    const config =
                      statusConfig[item.status] ??
                      statusConfig.submitted;

                    const percentage = totalStatusIssues
                      ? (item.total / totalStatusIssues) * 100
                      : 0;

                    return (
                      <div key={item.status}>
                        <div className="mb-2 flex justify-between gap-3 text-sm">
                          <span className="font-medium text-slate-700">
                            {config.label}
                          </span>
                          <span className="font-semibold text-slate-900">
                            {numberFormat(item.total)}
                            <span className="ml-2 text-xs font-normal text-slate-400">
                              {percentage.toFixed(1)}%
                            </span>
                          </span>
                        </div>

                        <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full transition-all ${config.color}`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}

                  {issues.length === 0 && (
                    <EmptyState message="No issue status data found." />
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-5">
                  <h2 className="font-bold text-slate-900">
                    User Distribution
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Registered users by role.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <MiniStat
                    label="Citizens"
                    value={overview.users.citizens}
                    color="bg-teal-50 text-teal-700"
                  />
                  <MiniStat
                    label="Admins"
                    value={overview.users.admins}
                    color="bg-violet-50 text-violet-700"
                  />
                  <MiniStat
                    label="Department Managers"
                    value={overview.users.department_managers}
                    color="bg-blue-50 text-blue-700"
                  />
                  <MiniStat
                    label="Maintenance Staff"
                    value={overview.users.maintenance_staff}
                    color="bg-orange-50 text-orange-700"
                  />
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">
                      Active Users
                    </span>
                    <span className="font-semibold text-green-700">
                      {numberFormat(overview.users.active_users)}
                    </span>
                  </div>
                  <div className="mt-3 flex justify-between text-sm">
                    <span className="text-slate-500">
                      Inactive Users
                    </span>
                    <span className="font-semibold text-red-600">
                      {numberFormat(overview.users.inactive_users)}
                    </span>
                  </div>
                  <div className="mt-3 flex justify-between text-sm">
                    <span className="text-slate-500">
                      Active Departments
                    </span>
                    <span className="font-semibold text-teal-700">
                      {numberFormat(overview.departments.active_departments)}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Trends */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-bold text-slate-900">
                    Issue Trends
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Track the number of reported issues over time.
                  </p>
                </div>

                <select
                  value={groupBy}
                  onChange={(e) =>
                    setGroupBy(e.target.value as GroupBy)
                  }
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-teal-600"
                >
                  <option value="day">Daily</option>
                  <option value="week">Weekly</option>
                  <option value="month">Monthly</option>
                </select>
              </div>

              {trends.length > 0 ? (
                <div className="flex h-64 items-end gap-2 overflow-x-auto border-b border-l border-slate-200 px-3 pb-2 pt-4">
                  {trends.map((item, index) => {
                    const height =
                      (item.total_issues / maximumTrend) * 100;

                    return (
                      <div
                        key={`${item.period}-${index}`}
                        className="group flex h-full min-w-9 flex-1 flex-col items-center justify-end"
                      >
                        <span className="mb-2 text-[10px] font-semibold text-slate-600">
                          {item.total_issues}
                        </span>

                        <div
                          title={`${item.total_issues} issues`}
                          className="w-full max-w-12 rounded-t-md bg-teal-600 transition hover:bg-teal-800"
                          style={{
                            height: `${Math.max(height, 2)}%`,
                          }}
                        />

                        <span className="mt-2 max-w-14 truncate text-[9px] text-slate-400">
                          {new Date(item.period).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: groupBy === "month" ? undefined : "numeric",
                              year:
                                groupBy === "month"
                                  ? "2-digit"
                                  : undefined,
                            }
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <EmptyState message="No trend data available for this period." />
              )}
            </section>

            {/* Department Analytics */}
            <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 p-5">
                <h2 className="font-bold text-slate-900">
                  Department Performance
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Issue distribution across municipal departments.
                </p>
              </div>

              {departments.length === 0 ? (
                <EmptyState message="No department analytics found." />
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[850px] text-left">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="px-5 py-4">Department</th>
                        <th className="px-5 py-4">Total</th>
                        <th className="px-5 py-4">Submitted</th>
                        <th className="px-5 py-4">In Progress</th>
                        <th className="px-5 py-4">Resolved</th>
                        <th className="px-5 py-4">Rejected</th>
                        <th className="px-5 py-4">Status</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                      {departments.map((department) => (
                        <tr
                          key={department.department_id}
                          className="transition hover:bg-slate-50"
                        >
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="rounded-lg bg-teal-50 p-2 text-teal-700">
                                <Building2 size={18} />
                              </div>
                              <span className="text-sm font-semibold text-slate-800">
                                {department.department_name}
                              </span>
                            </div>
                          </td>

                          <td className="px-5 py-4 text-sm font-bold text-slate-900">
                            {numberFormat(department.total_issues)}
                          </td>

                          <td className="px-5 py-4 text-sm text-slate-600">
                            {numberFormat(department.submitted_issues)}
                          </td>

                          <td className="px-5 py-4 text-sm text-slate-600">
                            {numberFormat(department.in_progress_issues)}
                          </td>

                          <td className="px-5 py-4 text-sm font-semibold text-green-700">
                            {numberFormat(department.resolved_issues)}
                          </td>

                          <td className="px-5 py-4 text-sm text-red-600">
                            {numberFormat(department.rejected_issues)}
                          </td>

                          <td className="px-5 py-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                department.is_active
                                  ? "bg-green-50 text-green-700"
                                  : "bg-red-50 text-red-700"
                              }`}
                            >
                              {department.is_active ? "Active" : "Inactive"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            {/* Staff Performance */}
            <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 p-5">
                <h2 className="font-bold text-slate-900">
                  Maintenance Staff Performance
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Assigned tasks and completion statistics.
                </p>
              </div>

              {staff.length === 0 ? (
                <EmptyState message="No staff performance data found." />
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[750px] text-left">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="px-5 py-4">Staff Member</th>
                        <th className="px-5 py-4">Assigned</th>
                        <th className="px-5 py-4">Active</th>
                        <th className="px-5 py-4">Completed</th>
                        <th className="px-5 py-4">Rejected</th>
                        <th className="px-5 py-4">Status</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                      {staff.map((member) => (
                        <tr
                          key={member.staff_id}
                          className="transition hover:bg-slate-50"
                        >
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              {member.staff_image ? (
                                <img
                                  src={member.staff_image}
                                  alt={member.staff_name}
                                  className="h-10 w-10 rounded-full object-cover"
                                />
                              ) : (
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 font-bold text-teal-700">
                                  {member.staff_name?.charAt(0) ?? "S"}
                                </div>
                              )}

                              <div>
                                <p className="text-sm font-semibold text-slate-800">
                                  {member.staff_name}
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                  {member.staff_email}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                            {numberFormat(member.assigned_tasks)}
                          </td>

                          <td className="px-5 py-4 text-sm text-blue-700">
                            {numberFormat(member.active_tasks)}
                          </td>

                          <td className="px-5 py-4 text-sm font-semibold text-green-700">
                            {numberFormat(member.completed_tasks)}
                          </td>

                          <td className="px-5 py-4 text-sm text-red-600">
                            {numberFormat(member.rejected_tasks)}
                          </td>

                          <td className="px-5 py-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                member.is_active
                                  ? "bg-green-50 text-green-700"
                                  : "bg-red-50 text-red-700"
                              }`}
                            >
                              {member.is_active ? "Active" : "Inactive"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4 text-xs text-slate-400">
              <span>CivicPulse Admin Analytics</span>
              <span>
                {filters.startDate} — {filters.endDate}
              </span>
            </div>
          </>
        )}
      </div>
    </main>
  );
}

// Reusable Stat Card
function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: "teal" | "amber" | "blue" | "green" | "purple";
}) {
  const colorClasses = {
    teal: "bg-teal-50 text-teal-700",
    amber: "bg-amber-50 text-amber-700",
    blue: "bg-blue-50 text-blue-700",
    green: "bg-green-50 text-green-700",
    purple: "bg-violet-50 text-violet-700",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {numberFormat(value)}
          </p>
        </div>

        <div className={`rounded-xl p-3 ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

function MiniStat({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className={`rounded-xl p-4 ${color}`}>
      <p className="text-xs font-medium opacity-80">{label}</p>
      <p className="mt-2 text-xl font-bold">{numberFormat(value)}</p>
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex min-h-36 flex-col items-center justify-center p-6 text-center">
      <BarChart3 size={30} className="text-slate-300" />
      <p className="mt-3 text-sm text-slate-500">{message}</p>
    </div>
  );
}
