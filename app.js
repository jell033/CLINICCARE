require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 5000;

// Root Route (Home Page)
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <title>ClinicCare API</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: #f9fafb;
          text-align: center;
          padding: 50px;
        }
        h1 {
          color: #2563eb;
        }
        p {
          color: #374151;
          font-size: 18px;
        }
        .status {
          margin-top: 20px;
          display: inline-block;
          padding: 10px 20px;
          border-radius: 8px;
          background: #dcfce7;
          color: #166534;
          font-weight: bold;
        }
        a {
          text-decoration: none;
          color: #2563eb;
        }
        a:hover {
          text-decoration: underline;
        }
      </style>
    </head>
    <body>
      <h1>🚀 ClinicCare API</h1>
      <p>Your healthcare system backend is up and running!</p>
      <div class="status">✅ Status: Online</div>
      <p>Check available endpoints:</p>
      <ul style="list-style:none; padding:0;">
        <li><a href="/api/patients">patients</a></li>
        <li><a href="/api/appointments">appointments</a></li>
        <li><a href="/api/medicines">medicines</a></li>
      </ul>
    </body>
    </html>
  `);
});

// Example API Routes
app.get("/api/patients", (req, res) => {
  res.json([{ id: 1, name: "Lawrence Caguicla" }]);
});

// Appointments API Route
app.get("/api/appointments", (req, res) => {
  res.json([
    { id: 1, patient: "Lawrence Caguicla", date: "2025-10-05" }
  ]);
});


app.get("/api/medicines", (req, res) => {
  res.json([{ id: 1, name: "Paracetamol" }]);
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 ClinicCare API running at http://localhost:${PORT}`);
});
