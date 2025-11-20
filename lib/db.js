// lib/db.js
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL, // example: 'postgres://user:pass@localhost:5432/cliniccare'
});

export default {
  query: (text, params) => pool.query(text, params),
};
