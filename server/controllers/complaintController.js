import Complaint from "../models/Complaint.js";
import Notification from "../models/Notification.js";

export const createComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.create({
      ...req.body,
      createdBy: req.user._id,
      supporters: [req.user._id],
    });

    await Notification.create({
      user: req.user._id,
      title: "Complaint Submitted",
      message: `"${complaint.title}" submitted successfully`,
      type: "success",
      complaint: complaint._id,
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
    .populate("createdBy", "name avatar")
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

  const alreadyVoted = complaint.supporters.some(
    (id) => id.toString() === req.user._id.toString(),
  );

  if (alreadyVoted) {
    return res.status(400).json({
      message: "Already supported",
    });
  }

  complaint.supporters.push(req.user._id);
  complaint.votes += 1;

  await complaint.save();

  if (complaint.createdBy) {
    await Notification.create({
      user: complaint.createdBy,
      title: "Complaint Supported",
      message: `Your complaint received new support`,
      type: "info",
      complaint: complaint._id,
    });
  }

  res.json({
    success: true,
    complaint,
  });
};

export const assignComplaint = async (req, res) => {
  try {
    const { officerId, contractorId } = req.body;

    const complaint = await Complaint.findById(req.params.id);

    complaint.assignedOfficer = officerId || null;
    complaint.assignedContractor = contractorId || null;
    complaint.status = "assigned";

    await complaint.save();

    if (officerId) {
      await Notification.create({
        user: officerId,
        title: "New Assigned Issue",
        message: complaint.title,
        type: "warning",
        complaint: complaint._id,
      });
    }

    res.json({
      success: true,
      complaint,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const updateComplaintStatus = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    complaint.status = req.body.status;
    await complaint.save();

    if (complaint.createdBy) {
      await Notification.create({
        user: complaint.createdBy,
        title: "Complaint Updated",
        message: `Status changed to ${req.body.status}`,
        type: "success",
        complaint: complaint._id,
      });
    }

    res.json({
      success: true,
      complaint,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const getAssignedComplaints = async (req, res) => {
  const complaints = await Complaint.find({
    $or: [
      { assignedOfficer: req.user._id },
      { assignedContractor: req.user._id },
    ],
  }).sort("-createdAt");

  res.json({
    success: true,
    complaints,
  });
};
