import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    category: String,
    severity: String,
    image: String,

    location: {
      lat: Number,
      lng: Number,
      address: String,
    },

    status: {
      type: String,
      enum: [
        "reported",
        "assigned",
        "in-progress",
        "resolved",
        "verified",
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

    ward: {
      type: String,
      default: "Ward 12",
    },

    dueDate: {
      type: Date,
      default: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Complaint", complaintSchema);
