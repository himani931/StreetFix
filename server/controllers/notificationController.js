import Notification from "../models/Notification.js";

export const getNotifications = async (req, res) => {
  const notifications = await Notification.find({
    user: req.user._id,
  }).sort("-createdAt");

  res.json({
    success: true,
    notifications,
  });
};

export const markRead = async (req, res) => {
  const notification = await Notification.findById(req.params.id);

  if (!notification) {
    return res.status(404).json({
      message: "Notification not found",
    });
  }

  notification.read = true;
  await notification.save();

  res.json({
    success: true,
  });
};
