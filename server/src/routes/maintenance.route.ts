import { Router } from "express";

import {
  getMaintenanceDashboardController,
  getAssignedIssuesController,
  getAssignedIssueByIdController,
  updateAssignedIssueStatusController,
  addIssueWorkNoteController,
  getIssueWorkNotesController,
  uploadCompletionPhotosController,
} from "../controllers/maintenance.controller.js";

import { updateProfileController } from "../controllers/profile.controller.js";
import upload from "../middlewares/upload.middleware.js";

import {
  requireAuth,
  requireMaintenanceStaff,
} from "../middlewares/auth.middleware.js";

const router = Router();

// Profile: All authenticated users can update their own profile
router.patch(
  "/profile",
  requireAuth,
  upload.single("image"),
  updateProfileController
);

// All remaining routes require maintenance staff
router.use(requireAuth, requireMaintenanceStaff);

// Dashboard
router.get("/dashboard", getMaintenanceDashboardController);

// Assigned issues
router.get("/issues", getAssignedIssuesController);

// Single assigned issue
router.get("/issues/:id", getAssignedIssueByIdController);

// Update issue status
router.patch("/issues/:id/status", updateAssignedIssueStatusController);

// Add work note
router.post("/issues/:id/notes", addIssueWorkNoteController);

// Get work notes
router.get("/issues/:id/notes", getIssueWorkNotesController);

// Completion photos
router.post(
  "/issues/:id/completion-photos",
  upload.array("photos", 5),
  uploadCompletionPhotosController
);

export default router;
