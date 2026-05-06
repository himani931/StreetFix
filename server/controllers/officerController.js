import Complaint from "../models/Complaint.js";

export const myAssigned = async (req, res) => {
  const complaints = await Complaint.find({
    assignedOfficer: req.user._id,
  }).sort("-createdAt");

  res.json({
    success: true,
    complaints,
  });
};

export const claimTicket = async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);

  complaint.assignedOfficer = req.user._id;
  complaint.status = "claimed";

  complaint.timeline.push({
    type: "claimed",
    text: "Officer claimed ticket",
    by: req.user._id,
  });

  await complaint.save();

  res.json({
    success: true,
    complaint,
  });
};
