import mongoose from "mongoose";

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      enum: [
        "Accident",
        "Fire",
        "Medical Emergency",
        "Public Safety",
        "Infrastructure",
        "Other",
      ],
      required: true,
    },

    location: {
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

    address: {
      type: String,
    },

    // 📸 Media (image / video URLs)
    media: [
      {
        url: {
          type: String,
          required: true,
        },
        type: {
          type: String,
          enum: ["image", "video"],
          required: true,
        },
      },
    ],

    // 👍 Upvote / Downvote System
    upvotes: {
      type: Number,
      default: 0,
    },

    downvotes: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: ["reported", "verified", "in_progress", "resolved"],
      default: "reported",
    },

    reportedBy: {
      guestId: { type: String },
      userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    },

    isDuplicate: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// 🌍 Enable geospatial queries
incidentSchema.index({ location: "2dsphere" });

export default mongoose.model("Incident", incidentSchema);
