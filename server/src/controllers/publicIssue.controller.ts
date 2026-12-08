import type { Request, Response } from "express";
import {
  getAllPublicIssues,
  getFilteredPublicIssues,
  getPublicIssueById,
} from "../models/publicIssue.model.js";

const VALID_STATUSES = [
  "submitted",
  "pending",
  "under_review",
  "assigned",
  "in_progress",
  "resolved",
  "closed",
];

// Get all citizen reports
export const getAllPublicIssuesController = async (
  req: Request,
  res: Response
) => {
  try {
    if (Object.keys(req.query).length === 0) {
      const issues = await getAllPublicIssues();

      return res.status(200).json({
        success: true,
        message: "Public issues retrieved successfully",
        total: issues.length,
        data: issues,
      });
    }

    const page =
      req.query.page === undefined ? 1 :
      typeof req.query.page === "string" ? Number(req.query.page) : NaN;
    const requestedLimit =
      req.query.limit === undefined ? 20 :
      typeof req.query.limit === "string" ? Number(req.query.limit) : NaN;
    const category =
      typeof req.query.category === "string"
        ? req.query.category.trim()
        : undefined;
    const status =
      typeof req.query.status === "string"
        ? req.query.status.trim()
        : undefined;
    const search =
      typeof req.query.search === "string"
        ? req.query.search.trim()
        : undefined;

    if (
      !Number.isSafeInteger(page) ||
      page < 1 ||
      !Number.isSafeInteger(requestedLimit) ||
      requestedLimit < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Page and limit must be positive integers.",
      });
    }

    if (
      (req.query.category !== undefined && category === undefined) ||
      (req.query.status !== undefined && status === undefined) ||
      (req.query.search !== undefined && search === undefined)
    ) {
      return res.status(400).json({
        success: false,
        message: "Category, status, and search filters must be single values.",
      });
    }

    if (status && !VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid issue status filter.",
      });
    }

    if (search && search.length > 200) {
      return res.status(400).json({
        success: false,
        message: "Search text must be 200 characters or fewer.",
      });
    }

    const result = await getFilteredPublicIssues({
      page,
      limit: Math.min(requestedLimit, 100),
      category,
      status,
      search,
    });

    return res.status(200).json({
      success: true,
      message: "Public issues retrieved successfully",
      data: result,
    });
  } catch (error) {
    console.error("Get Public Issues Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve public issues",
    });
  }
};


// Get issue by id
export const getPublicIssueByIdController = async (
  req: Request,
  res: Response
) => {
  try {
    const { id } = req.params;

    if (typeof id !== "string" || !id) {
      return res.status(400).json({
        success: false,
        message: "Issue ID is required.",
      });
    }

    const issue = await getPublicIssueById(id);

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: "Issue not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Issue details retrieved successfully.",
      data: issue,
    });

  } catch (error) {
    console.error("Get Public Issue Details Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve issue details.",
    });
  }
};