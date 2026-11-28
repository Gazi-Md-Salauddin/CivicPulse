import { Router } from "express";

import {
  getAdminAnalyticsOverviewController,
  getAdminIssueAnalyticsController,
  getAdminDepartmentAnalyticsController,
  getAdminIssueTrendsController,
  getAdminStaffPerformanceController,
} from "../controllers/adminAnalytics.controller.js";

import {
  requireAuth,
  requireAdmin,
} from "../middlewares/auth.middleware.js";

const router = Router();

router.use(requireAuth, requireAdmin);

// Analytics Overview
router.get("/overview", getAdminAnalyticsOverviewController);

// Issue Status Analytics
router.get("/issues", getAdminIssueAnalyticsController);

// Department Analytics
router.get("/departments", getAdminDepartmentAnalyticsController);

// Issue Trends
router.get("/trends", getAdminIssueTrendsController);

// Staff Performance
router.get("/staff-performance", getAdminStaffPerformanceController);

export default router;
