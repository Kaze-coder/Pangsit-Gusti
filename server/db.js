import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const dbConfig = {
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

const databaseName = process.env.DB_NAME || 'pangsit_gusti_db';

let pool = null;

export async function initDatabase() {
  try {
    // 1. Connect without database to ensure DB exists
    const rootConnection = await mysql.createConnection(dbConfig);
    await rootConnection.query(
      `CREATE DATABASE IF NOT EXISTS \`${databaseName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
    await rootConnection.end();

    // 2. Initialize connection pool to database
    pool = mysql.createPool({
      ...dbConfig,
      database: databaseName,
    });

    console.log(`[MySQL] Connected to database '${databaseName}' on ${dbConfig.host}:${dbConfig.port}`);
    return pool;
  } catch (error) {
    console.error('[MySQL Error] Failed to connect/initialize database:', error.message);
    throw error;
  }
}

export function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      ...dbConfig,
      database: databaseName,
    });
  }
  return pool;
}

export default {
  initDatabase,
  getPool,
};
