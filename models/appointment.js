const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  patientName: String,
  date: String,
  time: String,
  doctor: String,
  status: { type: String, default: "Scheduled" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Appointment", appointmentSchema);
