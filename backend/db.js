const sql = require('mssql');
require('dotenv').config();

const dbConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_DATABASE,
  port: parseInt(process.env.DB_PORT, 10) || 1433,
  requestTimeout: parseInt(process.env.DB_REQUEST_TIMEOUT, 10) || 300000,
  connectionTimeout: parseInt(process.env.DB_CONNECTION_TIMEOUT, 10) || 300000,
  options: {
    encrypt: process.env.DB_ENCRYPT === 'true',
    trustServerCertificate: true,
  },
};

const poolPromise = new sql.ConnectionPool(dbConfig)
  .connect()
  .then((pool) => {
    console.log('Connected to SQL Server:', process.env.DB_DATABASE);
    return pool;
  })
  .catch((err) => {
    console.error('Database Connection Failed:', err);
    throw err;
  });

module.exports = { sql, poolPromise };