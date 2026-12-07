const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const mysql = require('mysql2/promise');

let poolConfig;

if (process.env.DB_HOST) {
  poolConfig = {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 4000,
    user: process.env.DB_USERNAME || process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE || process.env.DB_NAME || 'sys',
    ssl: {
      minVersion: 'TLSv1.2',
      rejectUnauthorized: true
    },
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  };
} else if (process.env.DATABASE_URL) {
  poolConfig = {
    uri: process.env.DATABASE_URL,
    ssl: {
      minVersion: 'TLSv1.2',
      rejectUnauthorized: true
    }
  };
} else {
  poolConfig = {};
}

const pool = mysql.createPool(poolConfig);

/**
 * Sanitizes parameters for logging to prevent logging sensitive fields like passwords
 */
function sanitizeParams(params) {
  if (!params) return [];
  if (Array.isArray(params)) {
    return params.map(val => (typeof val === 'string' && val.length > 20 && !val.includes('@') && !val.includes(' ') ? '***' : val));
  }
  return params;
}

// Wrapper to log SQL execution details, duration, and errors
const originalExecute = pool.execute.bind(pool);
const originalQuery = pool.query.bind(pool);

pool.execute = async function (sql, values) {
  const start = Date.now();
  const trimmedSql = typeof sql === 'string' ? sql.replace(/\s+/g, ' ').trim() : sql;
  try {
    const result = await originalExecute(sql, values);
    const duration = Date.now() - start;
    const rowCount = Array.isArray(result[0]) ? result[0].length : result[0]?.affectedRows ?? 'N/A';
    console.log(`[DB EXECUTE] (${duration}ms) SQL: "${trimmedSql}" | Rows/Affected: ${rowCount}`);
    return result;
  } catch (error) {
    const duration = Date.now() - start;
    console.error(`[DB EXECUTE ERROR] (${duration}ms) SQL: "${trimmedSql}" | Error: ${error.message} (Code: ${error.code})`);
    throw error;
  }
};

pool.query = async function (sql, values) {
  const start = Date.now();
  const trimmedSql = typeof sql === 'string' ? sql.replace(/\s+/g, ' ').trim() : sql;
  try {
    const result = await originalQuery(sql, values);
    const duration = Date.now() - start;
    const rowCount = Array.isArray(result[0]) ? result[0].length : result[0]?.affectedRows ?? 'N/A';
    console.log(`[DB QUERY] (${duration}ms) SQL: "${trimmedSql}" | Rows/Affected: ${rowCount}`);
    return result;
  } catch (error) {
    const duration = Date.now() - start;
    console.error(`[DB QUERY ERROR] (${duration}ms) SQL: "${trimmedSql}" | Error: ${error.message} (Code: ${error.code})`);
    throw error;
  }
};

// Test the connection
pool.getConnection()
  .then(connection => {
    console.log('[DB CONNECT] Successfully connected to the MySQL/TiDB database pool.');
    connection.release();
  })
  .catch(err => {
    console.error('[DB CONNECT ERROR] Failed connecting to the database:', err.message);
  });

module.exports = pool;
