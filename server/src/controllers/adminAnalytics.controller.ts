
import type { Request, Response } from "express";

import {
  getAdminAnalyticsOverview,
  getAdminIssueAnalytics,
  getAdminDepartmentAnalytics,
  getAdminIssueTrends,
  getAdminStaffPerformance,
  type AnalyticsFilters,
} from "../models/adminAnalytics.model.js";

// Validate analytics date filters
const getAnalyticsFilters = (
  req: Request
): AnalyticsFilters | null => {
  const { startDate, endDate } = req.query;

  if (
    typeof startDate !== "string" ||
    typeof endDate !== "string"
  ) {
    return null;
  }

  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

  if (
    !dateRegex.test(startDate) ||
    !dateRegex.test(endDate)
  ) {
    return null;
  }

  const start = new Date(`${startDate}T00:00:00.000Z`);
  const end = new Date(`${endDate}T00:00:00.000Z`);

  if (
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime()) ||
    start.toISOString().slice(0, 10) !== startDate ||
    end.toISOString().slice(0, 10) !== endDate ||
    startDate > endDate
  ) {
    return null;
  }

  return { startDate, endDate };
};

// 1. Analytics Overview
export const getAdminAnalyticsOverviewController = async (
  req: Request,
  res: Response
) => {
  try {
    const filters = getAnalyticsFilters(req);

    if (!filters) {
      return res.status(400).json({
        success: false,
        message: "Valid startDate and endDate are required.",
      });
    }

    const data = await getAdminAnalyticsOverview(filters);

    return res.status(200).json({
      success: true,
      message: "Analytics overview retrieved successfully.",
      data,
    });
  } catch (error) {
    console.error("Admin Analytics Overview Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve analytics overview.",
    });
  }
};

// 2. Issue Status Analytics
export const getAdminIssueAnalyticsController = async (
  req: Request,
  res: Response
) => {
  try {
    const filters = getAnalyticsFilters(req);

    if (!filters) {
      return res.status(400).json({
        success: false,
        message: "Valid startDate and endDate are required.",
      });
    }

    const data = await getAdminIssueAnalytics(filters);

    return res.status(200).json({
      success: true,
      message: "Issue analytics retrieved successfully.",
      data,
    });
  } catch (error) {
    console.error("Admin Issue Analytics Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve issue analytics.",
    });
  }
};

// 3. Department Analytics
export const getAdminDepartmentAnalyticsController = async (
  req: Request,
  res: Response
) => {
  try {
    const filters = getAnalyticsFilters(req);

    if (!filters) {
      return res.status(400).json({
        success: false,
        message: "Valid startDate and endDate are required.",
      });
    }

    const data = await getAdminDepartmentAnalytics(filters);

    return res.status(200).json({
      success: true,
      message: "Department analytics retrieved successfully.",
      data,
    });
  } catch (error) {
    console.error("Admin Department Analytics Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve department analytics.",
    });
  }
};

// 4. Issue Trends Analytics
export const getAdminIssueTrendsController = async (
  req: Request,
  res: Response
) => {
  try {
    const filters = getAnalyticsFilters(req);

    if (!filters) {
      return res.status(400).json({
        success: false,
        message: "Valid startDate and endDate are required.",
      });
    }

    const groupBy = req.query.groupBy ?? "day";

    if (
      typeof groupBy !== "string" ||
      !["day", "week", "month"].includes(groupBy)
    ) {
      return res.status(400).json({
        success: false,
        message: "groupBy must be day, week, or month.",
      });
    }

    const data = await getAdminIssueTrends({
      ...filters,
      groupBy: groupBy as "day" | "week" | "month",
    });

    return res.status(200).json({
      success: true,
      message: "Issue trends retrieved successfully.",
      data,
    });
  } catch (error) {
    console.error("Admin Issue Trends Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve issue trends.",
    });
  }
};

// 5. Staff Performance Analytics
export const getAdminStaffPerformanceController = async (
  req: Request,
  res: Response
) => {
  try {
    const filters = getAnalyticsFilters(req);

    if (!filters) {
      return res.status(400).json({
        success: false,
        message: "Valid startDate and endDate are required.",
      });
    }

    const data = await getAdminStaffPerformance(filters);

    return res.status(200).json({
      success: true,
      message: "Staff performance retrieved successfully.",
      data,
    });
  } catch (error) {
    console.error("Admin Staff Performance Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve staff performance.",
    });
  }
};
