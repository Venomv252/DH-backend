import mongoose from "mongoose";

const upvoteSchema = new mongoose.Schema(
  {
    incidentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Incident",
      required: true
    },
    guestId: {
      type: String,
      required: true
    },
    votedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Prevent duplicate voting
upvoteSchema.index({ incidentId: 1, guestId: 1 }, { unique: true });

export default mongoose.model("Upvote", upvoteSchema);
