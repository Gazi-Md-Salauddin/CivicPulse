import { api } from "@/services/api";

export interface AnalyticsFilters {
  startDate: string;
  endDate: string;
}

export interface AnalyticsOverview {
  issues: {
    total_issues: number;
    submitted_issues: number;
    under_review_issues: number;
    assigned_issues: number;
    in_progress_issues: number;
    resolved_issues: number;
    closed_issues: number;
    rejected_issues: number;
    critical_issues: number | null;
    high_priority_issues: number | null;
    unique_reporters: number;
  };
  users: {
    total_users: number;
    active_users: number;
    inactive_users: number;
    admins: number;
    citizens: number;
    department_managers: number;
    maintenance_staff: number;
  };
  departments: {
    total_departments: number;
    active_departments: number;
    inactive_departments: number;
  };
}

export interface IssueAnalytics {
  status: string;
  total: number;
}

export interface DepartmentAnalytics {
  department_id: string;
  department_name: string;
  is_active: boolean;
  total_issues: number;
  submitted_issues: number;
  under_review_issues: number;
  assigned_issues: number;
  in_progress_issues: number;
  resolved_issues: number;
  closed_issues: number;
  rejected_issues: number;
}

export interface IssueTrend {
  period: string;
  total_issues: number;
  submitted_issues: number;
  under_review_issues: number;
  assigned_issues: number;
  in_progress_issues: number;
  resolved_issues: number;
  closed_issues: number;
  rejected_issues: number;
}

export interface StaffPerformance {
  staff_id: string;
  staff_name: string;
  staff_email: string;
  staff_image: string | null;
  is_active: boolean;
  assigned_tasks: number;
  active_tasks: number;
  completed_tasks: number;
  rejected_tasks: number;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

const buildQuery = (filters: AnalyticsFilters) => {
  const params = new URLSearchParams({
    startDate: filters.startDate,
    endDate: filters.endDate,
  });

  return params.toString();
};

export const getAnalyticsOverview = async (
  filters: AnalyticsFilters
) => {
  const result = await api.get<ApiResponse<AnalyticsOverview>>(
    `/admin/analytics/overview?${buildQuery(filters)}`
  );

  return result.data;
};

export const getIssueAnalytics = async (
  filters: AnalyticsFilters
) => {
  const result = await api.get<ApiResponse<IssueAnalytics[]>>(
    `/admin/analytics/issues?${buildQuery(filters)}`
  );

  return result.data;
};

export const getDepartmentAnalytics = async (
  filters: AnalyticsFilters
) => {
  const result = await api.get<ApiResponse<DepartmentAnalytics[]>>(
    `/admin/analytics/departments?${buildQuery(filters)}`
  );

  return result.data;
};

export const getIssueTrends = async (
  filters: AnalyticsFilters,
  groupBy: "day" | "week" | "month" = "day"
) => {
  const params = new URLSearchParams({
    ...filters,
    groupBy,
  });

  const result = await api.get<ApiResponse<IssueTrend[]>>(
    `/admin/analytics/trends?${params.toString()}`
  );

  return result.data;
};

export const getStaffPerformance = async (
  filters: AnalyticsFilters
) => {
  const result = await api.get<ApiResponse<StaffPerformance[]>>(
    `/admin/analytics/staff-performance?${buildQuery(filters)}`
  );

  return result.data;
};
