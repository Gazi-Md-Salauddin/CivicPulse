import { Router } from "express";
import {
  createIssueController,
  getCitizenIssueDetailsController,
  getCitizenIssueHistoryController,
  getIssuesController,
  searchIssueLocationController,
} from "../controllers/reportIssue.controller.js";
import { requireAuth, requireCitizen } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/location/search", searchIssueLocationController);

router.post("/", requireAuth, createIssueController);
router.get("/", requireAuth, requireCitizen, getIssuesController);
router.get("/:issueId/history", requireAuth, requireCitizen, getCitizenIssueHistoryController);
router.get("/:issueId", requireAuth, requireCitizen, getCitizenIssueDetailsController);


export default router;