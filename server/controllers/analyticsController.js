import Complaint from "../models/Complaint.js";
import { calcWardScore } from "../utils/scoreEngine.js";

export const getAnalytics = async (_req, res) => {
  const complaints = await Complaint.find();

  const byCategory = {};
  complaints.forEach((c) => {
    byCategory[c.category] = (byCategory[c.category] || 0) + 1;
  });

  const overdue = complaints.filter(
    (c) => new Date(c.dueDate) < new Date() && c.status !== "verified",
  ).length;

  res.json({
    success: true,
    total: complaints.length,
    overdue,
    wardScore: calcWardScore(complaints),
    categories: byCategory,
  });
};

export const leaderboard = async (_req, res) => {
  const wards = await Complaint.aggregate([
    {
      $group: {
        _id: "$ward",
        total: { $sum: 1 },
        verified: {
          $sum: {
            $cond: [{ $eq: ["$status", "verified"] }, 1, 0],
          },
        },
      },
    },
  ]);

  res.json({
    success: true,
    wards,
  });
};
