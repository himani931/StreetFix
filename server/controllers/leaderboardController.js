import User from "../models/User.js";

export const getLeaderboard = async (_req, res) => {
  const users = await User.find()
    .sort("-trustScore")
    .limit(20)
    .select("-password");

  res.json({
    success: true,
    users,
  });
};
