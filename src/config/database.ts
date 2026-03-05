import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

export const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT || '5432'),
  
  ssl: {
    rejectUnauthorized: false
  }
});


pool.connect((err, client, release) => {
  if (err) {
    return console.error('Connection Failed:', err.message);
  }
  console.log('Connection to Supabase PostgresSQL Succeded');
  if (release) release();
});