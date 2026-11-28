
import pool from "../config/db.js";
import { getIssueWorkflowSchemaFeatures } from "../lib/issueWorkflow.js";

export interface AnalyticsFilters {
  startDate: string;
  endDate: string;
}

// ============================================
// ADMIN ANALYTICS OVERVIEW
// ============================================

export const getAdminAnalyticsOverview = async ({
  startDate,
  endDate,
}: AnalyticsFilters) => {
  const workflowSchema = await getIssueWorkflowSchemaFeatures();

  const prioritySelect = workflowSchema.priorityAvailable
    ? `
        COUNT(*) FILTER (
          WHERE ri.priority = 'critical'
        )::int AS critical_issues,

        COUNT(*) FILTER (
          WHERE ri.priority = 'high'
        )::int AS high_priority_issues
      `
    : `
        NULL::int AS critical_issues,
        NULL::int AS high_priority_issues
      `;

  const issueResult = await pool.query(
    `SELECT
       COUNT(*)::int AS total_issues,

       COUNT(*) FILTER (
         WHERE ri.status IN ('pending', 'submitted')
       )::int AS submitted_issues,

       COUNT(*) FILTER (
         WHERE ri.status = 'under_review'
       )::int AS under_review_issues,

       COUNT(*) FILTER (
         WHERE ri.status = 'assigned'
       )::int AS assigned_issues,

       COUNT(*) FILTER (
         WHERE ri.status = 'in_progress'
       )::int AS in_progress_issues,

       COUNT(*) FILTER (
         WHERE ri.status = 'resolved'
       )::int AS resolved_issues,

       COUNT(*) FILTER (
         WHERE ri.status = 'closed'
       )::int AS closed_issues,

       COUNT(*) FILTER (
         WHERE ri.status = 'rejected'
       )::int AS rejected_issues,

       ${prioritySelect},

       COUNT(DISTINCT ri.reporter_id)::int AS unique_reporters

     FROM reportissues ri

     WHERE ri.created_at >= $1::date
       AND ri.created_at < ($2::date + INTERVAL '1 day')`,
    [startDate, endDate]
  );

  // User statistics
  const userResult = await pool.query(
    `SELECT
       COUNT(*)::int AS total_users,

       COUNT(*) FILTER (
         WHERE is_active IS TRUE
       )::int AS active_users,

       COUNT(*) FILTER (
         WHERE is_active IS FALSE
       )::int AS inactive_users,

       COUNT(*) FILTER (
         WHERE role = 'admin'
       )::int AS admins,

       COUNT(*) FILTER (
         WHERE role = 'citizen'
       )::int AS citizens,

       COUNT(*) FILTER (
         WHERE role = 'department_manager'
       )::int AS department_managers,

       COUNT(*) FILTER (
         WHERE role = 'maintenance_staff'
       )::int AS maintenance_staff

     FROM "user"`
  );

  // Department statistics
  const departmentResult = await pool.query(
    `SELECT
       COUNT(*)::int AS total_departments,

       COUNT(*) FILTER (
         WHERE is_active IS TRUE
       )::int AS active_departments,

       COUNT(*) FILTER (
         WHERE is_active IS FALSE
       )::int AS inactive_departments

     FROM departments`
  );

  return {
    issues: issueResult.rows[0],
    users: userResult.rows[0],
    departments: departmentResult.rows[0],
  };
};


// ============================================
// ISSUE STATUS ANALYTICS
// ============================================

export const getAdminIssueAnalytics = async ({
  startDate,
  endDate,
}: AnalyticsFilters) => {
  const result = await pool.query(
    `SELECT
       ri.status,
       COUNT(*)::int AS total

     FROM reportissues ri

     WHERE ri.created_at >= $1::date
       AND ri.created_at < ($2::date + INTERVAL '1 day')

     GROUP BY ri.status
     ORDER BY total DESC`,
    [startDate, endDate]
  );

  return result.rows;
};


// ============================================
// DEPARTMENT ANALYTICS
// ============================================

export const getAdminDepartmentAnalytics = async ({
  startDate,
  endDate,
}: AnalyticsFilters) => {
  const result = await pool.query(
    `WITH department_issues AS (
       SELECT DISTINCT
         ri.id,
         ri.status,
         icd.department_id

       FROM reportissues ri

       INNER JOIN issue_category_departments icd
         ON LOWER(REPLACE(TRIM(icd.category), ' ', '_')) =
            LOWER(TRIM(ri.category))

       WHERE ri.created_at >= $1::date
         AND ri.created_at < ($2::date + INTERVAL '1 day')
     )

     SELECT
       d.id AS department_id,
       d.name AS department_name,
       d.is_active,

       COUNT(di.id)::int AS total_issues,

       COUNT(di.id) FILTER (
         WHERE di.status IN ('pending', 'submitted')
       )::int AS submitted_issues,

       COUNT(di.id) FILTER (
         WHERE di.status = 'under_review'
       )::int AS under_review_issues,

       COUNT(di.id) FILTER (
         WHERE di.status = 'assigned'
       )::int AS assigned_issues,

       COUNT(di.id) FILTER (
         WHERE di.status = 'in_progress'
       )::int AS in_progress_issues,

       COUNT(di.id) FILTER (
         WHERE di.status = 'resolved'
       )::int AS resolved_issues,

       COUNT(di.id) FILTER (
         WHERE di.status = 'closed'
       )::int AS closed_issues,

       COUNT(di.id) FILTER (
         WHERE di.status = 'rejected'
       )::int AS rejected_issues

     FROM departments d

     LEFT JOIN department_issues di
       ON di.department_id = d.id

     GROUP BY
       d.id,
       d.name,
       d.is_active

     ORDER BY total_issues DESC, d.name ASC`,
    [startDate, endDate]
  );

  return result.rows;
};


// ============================================
// ISSUE TRENDS ANALYTICS
// ============================================

export const getAdminIssueTrends = async ({
  startDate,
  endDate,
  groupBy = "day",
}: AnalyticsFilters & {
  groupBy?: "day" | "week" | "month";
}) => {
  const intervalMap = {
    day: "day",
    week: "week",
    month: "month",
  } as const;

  const interval = intervalMap[groupBy];

  const result = await pool.query(
    `SELECT
       DATE_TRUNC('${interval}', ri.created_at) AS period,

       COUNT(*)::int AS total_issues,

       COUNT(*) FILTER (
         WHERE ri.status IN ('pending', 'submitted')
       )::int AS submitted_issues,

       COUNT(*) FILTER (
         WHERE ri.status = 'under_review'
       )::int AS under_review_issues,

       COUNT(*) FILTER (
         WHERE ri.status = 'assigned'
       )::int AS assigned_issues,

       COUNT(*) FILTER (
         WHERE ri.status = 'in_progress'
       )::int AS in_progress_issues,

       COUNT(*) FILTER (
         WHERE ri.status = 'resolved'
       )::int AS resolved_issues,

       COUNT(*) FILTER (
         WHERE ri.status = 'closed'
       )::int AS closed_issues,

       COUNT(*) FILTER (
         WHERE ri.status = 'rejected'
       )::int AS rejected_issues

     FROM reportissues ri

     WHERE ri.created_at >= $1::date
       AND ri.created_at < ($2::date + INTERVAL '1 day')

     GROUP BY period
     ORDER BY period ASC`,
    [startDate, endDate]
  );

  return result.rows;
};


// ============================================
// STAFF PERFORMANCE ANALYTICS
// ============================================

export const getAdminStaffPerformance = async ({
  startDate,
  endDate,
}: AnalyticsFilters) => {
  const result = await pool.query(
    `SELECT
       u.id AS staff_id,
       u.name AS staff_name,
       u.email AS staff_email,
       u.image AS staff_image,
       u.is_active,

       COUNT(DISTINCT ri.id)::int AS assigned_tasks,

       COUNT(DISTINCT ri.id) FILTER (
         WHERE ri.status IN ('assigned', 'in_progress')
       )::int AS active_tasks,

       COUNT(DISTINCT ri.id) FILTER (
         WHERE ri.status IN ('resolved', 'closed')
       )::int AS completed_tasks,

       COUNT(DISTINCT ri.id) FILTER (
         WHERE ri.status = 'rejected'
       )::int AS rejected_tasks

     FROM issue_assignments ia

     INNER JOIN "user" u
       ON u.id = ia.staff_id

     INNER JOIN reportissues ri
       ON ri.id = ia.issue_id

     WHERE ri.created_at >= $1::date
       AND ri.created_at < ($2::date + INTERVAL '1 day')
       AND u.role = 'maintenance_staff'

     GROUP BY
       u.id,
       u.name,
       u.email,
       u.image,
       u.is_active

     ORDER BY
       completed_tasks DESC,
       assigned_tasks DESC`,
    [startDate, endDate]
  );

  return result.rows;
};
