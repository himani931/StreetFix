import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  createComplaint,
  getComplaints,
  voteComplaint,
  assignComplaint,
  updateComplaintStatus,
  getAssignedComplaints,
} from "../controllers/complaintController.js";

const router = express.Router();

router.get("/", getComplaints);
router.post("/", protect, createComplaint);
router.put("/:id/vote", protect, voteComplaint);

router.get("/assigned/me", protect, getAssignedComplaints);
router.put("/:id/assign", protect, assignComplaint);
router.put("/:id/status", protect, updateComplaintStatus);

export default router;
