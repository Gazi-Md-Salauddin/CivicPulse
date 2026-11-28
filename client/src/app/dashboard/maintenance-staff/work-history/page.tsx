
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Image as ImageIcon,
  MapPin,
  RefreshCw,
  Search,
  X,
} from "lucide-react";

import {
  getMaintenanceIssues,
  type WorkflowIssue,
} from "@/services/issue-workflow.service";

type HistoryStatus = "resolved" | "closed";
type Priority = "critical" | "high" | "medium" | "low";
type StatusFilter = "all" | HistoryStatus;

const PAGE_SIZE = 8;

const formatLabel = (value: string) =>
  value.replace(/_/g, " ").replace(/\b\w/g, (letter) =>
    letter.toUpperCase()
  );

const formatDate = (value: string) => {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatDateTime = (value: string) => {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const priorityStyles: Record<Priority, string> = {
  critical: "bg-red-50 text-red-700 border-red-100",
  high: "bg-orange-50 text-orange-700 border-orange-100",
  medium: "bg-amber-50 text-amber-700 border-amber-100",
  low: "bg-gray-100 text-gray-600 border-gray-200",
};

const statusStyles: Record<HistoryStatus, string> = {
  resolved: "bg-emerald-50 text-emerald-700",
  closed: "bg-gray-100 text-gray-600",
};

export default function MaintenanceWorkHistoryPage() {
  const [issues, setIssues] = useState<WorkflowIssue[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("all");

  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadHistory = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMaintenanceIssues();

      setIssues(response.data);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load work history."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadHistory();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [loadHistory]);

  // Only completed tasks
  const completedIssues = useMemo(() => {
    return issues.filter(
      (issue) =>
        issue.status === "resolved" ||
        issue.status === "closed"
    );
  }, [issues]);

  // Statistics
  const stats = useMemo(() => {
    const resolved = completedIssues.filter(
      (issue) => issue.status === "resolved"
    ).length;

    const closed = completedIssues.filter(
      (issue) => issue.status === "closed"
    ).length;

    const photos = completedIssues.reduce(
      (total, issue) =>
        total + (issue.completion_photos?.length ?? 0),
      0
    );

    return {
      total: completedIssues.length,
      resolved,
      closed,
      photos,
    };
  }, [completedIssues]);

  // Search and filtering
  const filteredIssues = useMemo(() => {
    const query = search.trim().toLowerCase();

    return completedIssues
      .filter((issue) => {
        const matchesSearch =
          !query ||
          issue.title.toLowerCase().includes(query) ||
          issue.id.toLowerCase().includes(query) ||
          (issue.location_address ?? "")
            .toLowerCase()
            .includes(query) ||
          issue.category.toLowerCase().includes(query);

        const matchesStatus =
          statusFilter === "all" ||
          issue.status === statusFilter;

        return matchesSearch && matchesStatus;
      })
      .sort(
        (a, b) =>
          new Date(b.updated_at).getTime() -
          new Date(a.updated_at).getTime()
      );
  }, [completedIssues, search, statusFilter]);

  const totalPages = Math.ceil(
    filteredIssues.length / PAGE_SIZE
  );

  const paginatedIssues = filteredIssues.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  // Reset pagination when filters change
  useEffect(() => {
    setPage(1);
  }, [search, statusFilter]);

  return (
    <main className="min-h-screen bg-[#F5FAF9] p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto space-y-6">

        {/* Header */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#0F766E]">
              Maintenance workspace
            </p>

            <h1 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
              Work History
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Review your completed maintenance tasks and previous work records.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadHistory()}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:border-[#0F766E] hover:text-[#0F766E] disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh history
          </button>
        </header>

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle size={19} className="mt-0.5 shrink-0" />

            <div className="flex-1">{error}</div>

            <button
              type="button"
              onClick={() => void loadHistory()}
              className="font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        {/* Statistics */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Total Completed"
            value={stats.total}
            description="Successfully completed tasks"
            icon={<ClipboardCheck size={21} />}
            iconBg="bg-teal-50"
            iconColor="text-[#0F766E]"
            loading={loading}
          />

          <StatCard
            title="Resolved Tasks"
            value={stats.resolved}
            description="Tasks marked as resolved"
            icon={<CheckCircle2 size={21} />}
            iconBg="bg-emerald-50"
            iconColor="text-emerald-600"
            loading={loading}
          />

          <StatCard
            title="Closed Tasks"
            value={stats.closed}
            description="Tasks officially closed"
            icon={<Activity size={21} />}
            iconBg="bg-gray-100"
            iconColor="text-gray-600"
            loading={loading}
          />

          <StatCard
            title="Completion Photos"
            value={stats.photos}
            description="Uploaded work evidence"
            icon={<ImageIcon size={21} />}
            iconBg="bg-blue-50"
            iconColor="text-blue-600"
            loading={loading}
          />

        </section>

        {/* Search & Filters */}
        <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            <div>
              <h2 className="font-bold text-gray-900">
                Completed Tasks
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Your previous maintenance activities
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">

              {/* Search */}
              <div className="relative sm:w-72">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Search tasks or locations..."
                  className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-9 text-sm outline-none transition focus:border-[#0F766E] focus:ring-2 focus:ring-teal-100"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                    aria-label="Clear search"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(
                    event.target.value as StatusFilter
                  )
                }
                className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-[#0F766E]"
              >
                <option value="all">All statuses</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>

            </div>
          </div>
        </section>

        {/* History List */}
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-gray-900">
                Work Records
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                {loading
                  ? "Loading records..."
                  : `${filteredIssues.length} completed records found`}
              </p>
            </div>

            <CalendarDays
              size={20}
              className="text-[#0F766E]"
            />
          </div>

          {/* Loading */}
          {loading && (
            <div className="min-h-64 text-center text-sm text-gray-500">
              <RefreshCw
                size={20}
                className="animate-spin mx-auto text-[#0F766E]"
              />
              Loading work history...
            </div>
          )}

          {/* Empty */}
          {!loading && !error && filteredIssues.length === 0 && (
            <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">

              <div className="flex size-14 items-center justify-center rounded-2xl bg-teal-50 text-[#0F766E]">
                <ClipboardCheck size={28} />
              </div>

              <h3 className="mt-4 font-semibold text-gray-900">
                {completedIssues.length === 0
                  ? "No completed tasks yet"
                  : "No matching records found"}
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                {completedIssues.length === 0
                  ? "Once you complete your assigned maintenance tasks, they will appear here."
                  : "Try another search keyword or change the status filter."}
              </p>

              {(search || statusFilter !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setStatusFilter("all");
                  }}
                  className="mt-4 text-sm font-semibold text-[#0F766E] hover:underline"
                >
                  Clear filters
                </button>
              )}
            </div>
          )}

          {/* Task Cards */}
          {!loading && !error && filteredIssues.length > 0 && (
            <div className="divide-y divide-gray-100">

              {paginatedIssues.map((issue) => {
                const status = issue.status as HistoryStatus;

                const priority = issue.priority as
                  | Priority
                  | null;

                return (
                  <article
                    key={issue.id}
                    className="p-5 transition hover:bg-gray-50/70"
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                      {/* Main Details */}
                      <div className="min-w-0 flex-1">

                        <div className="flex flex-wrap items-center gap-2">

                          <h3 className="font-semibold text-gray-900">
                            {issue.title}
                          </h3>

                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[status]}`}
                          >
                            {formatLabel(status)}
                          </span>

                          {priority && (
                            <span
                              className={`rounded-md border px-2 py-1 text-xs font-semibold ${priorityStyles[priority]}`}
                            >
                              {formatLabel(priority)} Priority
                            </span>
                          )}

                        </div>

                        <p className="mt-2 text-xs text-gray-400">
                          ID: {issue.id}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500">

                          <span className="inline-flex items-center gap-1.5">
                            <ClipboardCheck
                              size={15}
                              className="text-[#0F766E]"
                            />
                            {formatLabel(issue.category)}
                          </span>

                          <span className="inline-flex min-w-0 items-center gap-1.5">
                            <MapPin
                              size={15}
                              className="shrink-0 text-[#0F766E]"
                            />
                            <span className="truncate">
                              {issue.location_address ||
                                "Location unavailable"}
                            </span>
                          </span>

                        </div>

                        {/* Completion Information */}
                        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-400">

                          <span className="inline-flex items-center gap-1.5">
                            <Clock3 size={14} />
                            Updated: {formatDateTime(issue.updated_at)}
                          </span>

                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays size={14} />
                            Created: {formatDate(issue.created_at)}
                          </span>

                          <span className="inline-flex items-center gap-1.5">
                            <ImageIcon size={14} />
                            {issue.completion_photos?.length ?? 0} photos
                          </span>

                        </div>
                      </div>

                      {/* Action */}
                      <div className="flex shrink-0 items-center justify-between gap-4 lg:justify-end">

                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                          <CheckCircle2 size={15} />
                          Completed
                        </span>

                        <Link
                          href={`/dashboard/maintenance-staff/tasks/${issue.id}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-[#0F766E] hover:text-[#0F766E]"
                        >
                          View Details
                          <ArrowUpRight size={15} />
                        </Link>

                      </div>
                    </div>
                  </article>
                );
              })}

            </div>
          )}

          {/* Pagination */}
          {!loading && !error && totalPages > 1 && (
            <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

              <p className="text-xs text-gray-500">
                Showing{" "}
                {(page - 1) * PAGE_SIZE + 1}–
                {Math.min(
                  page * PAGE_SIZE,
                  filteredIssues.length
                )}{" "}
                of {filteredIssues.length} records
              </p>

              <div className="flex items-center gap-2">

                <button
                  type="button"
                  disabled={page === 1}
                  onClick={() =>
                    setPage((current) => current - 1)
                  }
                  className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="rounded-lg bg-teal-50 px-3 py-2 text-sm font-semibold text-[#0F766E]">
                  {page} / {totalPages}
                </span>

                <button
                  type="button"
                  disabled={page === totalPages}
                  onClick={() =>
                    setPage((current) => current + 1)
                  }
                  className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>

              </div>
            </div>
          )}

        </section>

        {/* Footer Note */}
        {!loading && !error && completedIssues.length > 0 && (
          <div className="flex items-start gap-3 rounded-xl border border-teal-100 bg-teal-50/70 p-4">
            <RefreshCw
              size={19}
              className="mt-0.5 shrink-0 text-[#0F766E]"
            />

            <div>
              <p className="text-sm font-semibold text-gray-800">
                Your maintenance work matters
              </p>

              <p className="mt-1 text-xs leading-5 text-gray-600">
                Your completed work records and uploaded evidence help
                maintain accountability and track infrastructure improvements.
              </p>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}

// Statistics Card
function StatCard({
  title,
  value,
  description,
  icon,
  iconBg,
  iconColor,
  loading,
}: {
  title: string;
  value: number;
  description: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  loading: boolean;
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">

      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">
          {title}
        </p>

        <div
          className={`flex size-11 items-center justify-center rounded-xl ${iconBg} ${iconColor}`}
        >
          {icon}
        </div>
      </div>

      <div className="mt-4">
        {loading ? (
          <div className="h-9 w-16 animate-pulse rounded-lg bg-gray-100" />
        ) : (
          <p className="text-3xl font-bold tracking-tight text-gray-900">
            {value}
          </p>
        )}

        <p className="mt-2 text-xs text-gray-400">
          {description}
        </p>
      </div>

    </div>
  );
}
