import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import guestRoutes from "./routes/guestroutes.js";

// ROUTES
import incidentRoutes from "./routes/incidentRoutes.js";

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.status(200).json({ message: "API is running 🚀" });
});



app.use("/api/guest", guestRoutes);

// Incident Routes
app.use("/api/incidents", incidentRoutes);

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
