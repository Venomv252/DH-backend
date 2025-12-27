import mongoose from "mongoose";

const guestSchema = new mongoose.Schema(
  {
    guestId: {
      type: String,
      unique: true,
      required: true,
      index: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    actionCount: {
      type: Number,
      default: 0,
      min: 0
    },

    maxActions: {
      type: Number,
      default: 10
    },

    convertedToUser: {
      type: Boolean,
      default: false
    },

    linkedUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    ipAddress: {
      type: String,
      index: true
    },

    lastActiveAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

export default mongoose.model("Guest", guestSchema);
