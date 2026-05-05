import Complaint from "../models/Complaint.js";

export const createComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.create({
      ...req.body,
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      complaint,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getComplaints = async (_req, res) => {
  const complaints = await Complaint.find()
    .populate("createdBy", "name")
    .sort("-createdAt");

  res.json({
    success: true,
    complaints,
  });
};

export const voteComplaint = async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);

  if (!complaint) {
    return res.status(404).json({
      message: "Complaint not found",
    });
  }

  const alreadyVoted = complaint.supporters.includes(req.user._id);

  if (alreadyVoted) {
    return res.status(400).json({
      message: "Already supported",
    });
  }

  complaint.supporters.push(req.user._id);
  complaint.votes += 1;

  await complaint.save();

  res.json({
    success: true,
    complaint,
  });
};
