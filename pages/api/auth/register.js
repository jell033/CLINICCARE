// pages/api/auth/register.js
import db from '../../../lib/db';
import bcrypt from 'bcrypt';

export default async function handler(req, res){
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { email, password, full_name, role } = req.body;
  if (!email || !password || !full_name || !role) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  try {
    const hashed = await bcrypt.hash(password, 10);
    // get role id
    const r = await db.query('SELECT id FROM roles WHERE name = $1', [role]);
    if (r.rowCount === 0) return res.status(400).json({ error: 'Invalid role' });
    const role_id = r.rows[0].id;

    const insert = await db.query(
      `INSERT INTO users (email, password_hash, full_name, role_id) VALUES ($1, $2, $3, $4) RETURNING id, email, full_name, role_id`,
      [email, hashed, full_name, role_id]
    );
    res.status(201).json({ user: insert.rows[0] });
  } catch (err) {
    console.error(err);
    if (err.code === '23505') return res.status(409).json({ error: 'Email already in use' });
    res.status(500).json({ error: 'Server error' });
  }
}
