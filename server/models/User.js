import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    googleId: {
      type: String,
      sparse: true,
      unique: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      default: null,
    },

    avatar: {
      type: String,
      default: "",
    },

    role: {
      type: String,
      enum: ["citizen", "officer", "contractor", "admin"],
      default: "citizen",
    },

    isOnboarded: {
      type: Boolean,
      default: false,
    },

    ward: {
      type: String,
      default: "",
    },

    department: {
      type: String,
      default: "",
    },

    trustScore: {
      type: Number,
      default: 100,
    },
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);
