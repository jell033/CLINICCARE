// pages/api/patients/index.js
import db from '../../../lib/db';
import { requireAuth } from '../../../lib/middleware/authMiddleware';
import { requireRole } from '../../../lib/middleware/rbacMiddleware';

async function handler(req, res) {
  if (req.method === 'GET') {
    const { page = 1, limit = 20, q = '' } = req.query;
    const offset = (page - 1) * limit;
    const rows = await db.query(
      `SELECT id, first_name, last_name, dob, phone FROM patients WHERE (first_name ILIKE $1 OR last_name ILIKE $1) ORDER BY id DESC LIMIT $2 OFFSET $3`,
      [`%${q}%`, limit, offset]
    );
    return res.json({ data: rows.rows });
  }

  if (req.method === 'POST') {
    const { first_name, last_name, dob, phone, address, medical_history } = req.body;
    if (!first_name || !last_name) return res.status(400).json({ error: 'Missing fields' });
    const createdBy = req.user.userId;
    const r = await db.query(
      `INSERT INTO patients (first_name, last_name, dob, phone, address, medical_history, created_by) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [first_name, last_name, dob, phone, address, medical_history, createdBy]
    );
    return res.status(201).json({ patient: r.rows[0] });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}

export default requireAuth(requireRole(['Admin','Doctor','Staff'])(handler));
