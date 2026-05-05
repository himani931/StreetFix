import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  createComplaint,
  getComplaints,
  voteComplaint,
} from "../controllers/complaintController.js";

const router = express.Router();

router.get("/", getComplaints);
router.post("/", protect, createComplaint);
router.put("/:id/vote", protect, voteComplaint);

export default router;
