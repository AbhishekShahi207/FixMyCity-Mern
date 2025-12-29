import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      enum: ["ROAD", "GARBAGE", "WATER", "ELECTRICITY", "OTHER"],
      required: true,
    },

    media: {
      type: [String], // image/video URLs (Cloudinary later)
      default: [],
    },

    // City-level admin control
    city: {
      type: String,
      required: true,
      trim: true,
    },

    // Map-based location (MongoDB GeoJSON)
    geoLocation: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true,
      },
    },

    status: {
      type: String,
      enum: [
        "REPORTED",
        "VERIFIED",
        "ASSIGNED",
        "IN_PROGRESS",
        "RESOLVED",
      ],
      default: "REPORTED",
    },

    // User who created complaint
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Worker assigned by admin
    assignedWorker: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    // Admin who verified / manages it
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// 🔥 Geo index for map queries (VERY IMPORTANT)
complaintSchema.index({ geoLocation: "2dsphere" });

const Complaint = mongoose.model("Complaint", complaintSchema);
export default Complaint;
