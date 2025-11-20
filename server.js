// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const Patient = require("./models/Patient");
const Appointment = require("./models/Appointment");
const Medicine = require("./models/Medicine");

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(express.json());

// --- MongoDB Connection ---
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection failed:", err));

// --- Root route ---
app.get("/", (req, res) => {
  res.send("✅ ClinicCare Backend with MongoDB is running!");
});

// --- Login route ---
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@gmail.com" && password === "1234") {
    return res.json({
      message: "Login successful",
      user: { name: "Admin", email },
    });
  }

  res.status(401).json({ error: "Invalid email or password" });
});

// ------------------- DASHBOARD -------------------
app.get("/api/dashboard", async (req, res) => {
  try {
    const totalPatients = await Patient.countDocuments();
    const totalAppointments = await Appointment.countDocuments();
    const totalMedicines = await Medicine.countDocuments();

    res.json({ totalPatients, totalAppointments, totalMedicines });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ------------------- PATIENTS CRUD -------------------
app.get("/api/patients", async (req, res) => {
  const data = await Patient.find();
  res.json(data);
});

app.post("/api/patients", async (req, res) => {
  const patient = new Patient(req.body);
  await patient.save();
  res.json({ message: "Patient added", patient });
});

app.put("/api/patients/:id", async (req, res) => {
  const { id } = req.params;
  const patient = await Patient.findByIdAndUpdate(id, req.body, { new: true });
  res.json({ message: "Patient updated", patient });
});

app.delete("/api/patients/:id", async (req, res) => {
  const { id } = req.params;
  await Patient.findByIdAndDelete(id);
  res.json({ message: "Patient deleted" });
});

// ------------------- APPOINTMENTS CRUD -------------------
app.get("/api/appointments", async (req, res) => {
  const data = await Appointment.find();
  res.json(data);
});

app.post("/api/appointments", async (req, res) => {
  const appointment = new Appointment(req.body);
  await appointment.save();
  res.json({ message: "Appointment added", appointment });
});

app.put("/api/appointments/:id", async (req, res) => {
  const { id } = req.params;
  const appointment = await Appointment.findByIdAndUpdate(id, req.body, { new: true });
  res.json({ message: "Appointment updated", appointment });
});

app.delete("/api/appointments/:id", async (req, res) => {
  const { id } = req.params;
  await Appointment.findByIdAndDelete(id);
  res.json({ message: "Appointment deleted" });
});

// ------------------- MEDICINES CRUD -------------------
app.get("/api/medicines", async (req, res) => {
  const data = await Medicine.find();
  res.json(data);
});

app.post("/api/medicines", async (req, res) => {
  const medicine = new Medicine(req.body);
  await medicine.save();
  res.json({ message: "Medicine added", medicine });
});

app.put("/api/medicines/:id", async (req, res) => {
  const { id } = req.params;
  const medicine = await Medicine.findByIdAndUpdate(id, req.body, { new: true });
  res.json({ message: "Medicine updated", medicine });
});

app.delete("/api/medicines/:id", async (req, res) => {
  const { id } = req.params;
  await Medicine.findByIdAndDelete(id);
  res.json({ message: "Medicine deleted" });
});

// --- Start Server ---
app.listen(PORT, () =>
  console.log(`✅ Server running at http://localhost:${PORT}`)
);
