import Incident from "../models/Incident.js";
import Guest from "../models/Guest.js";

// ==============================
// CREATE INCIDENT (Guest / User)
// ==============================
export const createIncident = async (req, res) => {
  try {
    const {
      title,
      description,
      type,
      latitude,
      longitude,
      media,
      guestId
    } = req.body;

    // Basic validation
    if (!title || !description || !latitude || !longitude || !guestId) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // 🔍 Find guest
    const guest = await Guest.findOne({ guestId });

    if (!guest) {
      return res.status(400).json({ message: "Invalid guest session" });
    }

    // ⛔ Check action limit
    if (guest.actionCount >= guest.maxActions) {
      return res.status(403).json({
        message: "Guest limit reached. Please register to continue."
      });
    }

    // 📌 Create Incident
    const incident = await Incident.create({
      title,
      description,
      type,
      location: {
        type: "Point",
        coordinates: [longitude, latitude]
      },
      media,
      reportedBy: {
        guestId: guest.guestId
      }
    });

    // 🔼 Increase guest action count
    guest.actionCount += 1;
    guest.lastActiveAt = new Date();
    await guest.save();

    return res.status(201).json({
      success: true,
      message: "Incident reported successfully",
      incident
    });

  } catch (error) {
    console.error("Create Incident Error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};


// ==============================
// GET ALL INCIDENTS
// ==============================
export const getAllIncidents = async (req, res) => {
  try {
    const incidents = await Incident.find().sort({ createdAt: -1 });
    res.status(200).json(incidents);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch incidents" });
  }
};
