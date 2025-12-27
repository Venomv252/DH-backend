import Guest from "../models/Guest.js";
import { v4 as uuidv4 } from "uuid";

export const createGuest = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }

    const guest = await Guest.create({
      guestId: `guest_${uuidv4()}`,
      name,
      ipAddress: req.ip,
      lastActiveAt: new Date()
    });

    res.status(201).json({
      success: true,
      message: "Guest created successfully",
      guest
    });
  } catch (error) {
    console.error("Guest creation error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
