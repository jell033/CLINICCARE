// pages/api/patients/[id].js
import db from '../../../../lib/db';
import { requireAuth } from '../../../../lib/middleware/authMiddleware';
import { requireRole } from '../../../../lib/middleware/rbacMiddleware';

async function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'GET') {
    const r = await db.query('SELECT * FROM patients WHERE id = $1', [id]);
    if (r.rowCount === 0) return res.status(404).json({ error: 'Not found' });
    return res.json({ patient: r.rows[0] });
  }

  if (req.method === 'PUT') {
    const { first_name, last_name, phone, address, medical_history } = req.body;
    const updater = req.user.userId;
    const r = await db.query(
      `UPDATE patients SET first_name=$1, last_name=$2, phone=$3, address=$4, medical_history=$5, updated_by=$6, updated_at=now() WHERE id=$7 RETURNING *`,
      [first_name, last_name, phone, address, medical_history, updater, id]
    );
    if (r.rowCount === 0) return res.status(404).json({ error: 'Not found' });
    return res.json({ patient: r.rows[0] });
  }

  if (req.method === 'DELETE') {
    await db.query('DELETE FROM patients WHERE id = $1', [id]);
    return res.status(204).end();
  }

  return res.status(405).json({ error: 'Method not allowed' });
}

export default requireAuth(requireRole(['Admin','Doctor','Staff'])(handler));
