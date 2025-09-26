const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "tpuser",
  password: process.env.DB_PASSWORD || "tppass",
  database: process.env.DB_NAME || "api_db",
  port: Number(process.env.DB_PORT || 5433),
});

module.exports = pool;
