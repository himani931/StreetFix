import mongoose from "mongoose";

const timelineSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: [
        "created",
        "assigned",
        "claimed",
        "progress",
        "resolved",
        "verified",
        "rejected",
        "escalated",
        "reopened",
      ],
    },
    text: String,
    by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    image: String,
  },
  { timestamps: true },
);

const complaintSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    category: String,
    severity: {
      type: String,
      default: "medium",
    },

    image: String,
    afterImage: String,

    progressImages: [String],

    location: {
      lat: Number,
      lng: Number,
      address: String,
    },

    ward: {
      type: String,
      default: "Ward 12",
    },

    status: {
      type: String,
      enum: [
        "reported",
        "assigned",
        "claimed",
        "in-progress",
        "resolved",
        "verified",
        "rejected",
        "overdue",
      ],
      default: "reported",
    },

    votes: {
      type: Number,
      default: 1,
    },

    supporters: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    assignedOfficer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    assignedContractor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    contractor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    citizenVerification: {
      approved: {
        type: Number,
        default: 0,
      },
      rejected: {
        type: Number,
        default: 0,
      },
    },

    escalationLevel: {
      type: Number,
      default: 0,
    },

    hotspotScore: {
      type: Number,
      default: 0,
    },

    dueDate: {
      type: Date,
      default: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },

    timeline: [timelineSchema],
  },
  { timestamps: true },
);

export default mongoose.model("Complaint", complaintSchema);
