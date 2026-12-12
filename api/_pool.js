// Shared PostgreSQL connection settings (Supabase, Neon, CockroachDB). Files starting with _ are not public routes.
const { Pool } = require('pg');
let pool = null;
function getPool() {
  if (!pool) {
    let cs = process.env.DATABASE_URL || '';
    const o = { max: 3, idleTimeoutMillis: 10000, connectionTimeoutMillis: 10000 };
    try {
      const u = new URL(cs); u.searchParams.delete('sslrootcert');
      if (process.env.DB_CA) { u.searchParams.delete('sslmode'); o.ssl = { ca: process.env.DB_CA.replace(/\\n/g, '\n') }; }
      else if (/supabase\.(com|co)$/.test(u.hostname)) { u.searchParams.delete('sslmode'); o.ssl = { rejectUnauthorized: false }; }
      cs = u.toString();
    } catch (e) {}
    if (process.env.DB_HOST) {
      Object.assign(o, { host: process.env.DB_HOST, port: +process.env.DB_PORT || 6543, user: process.env.DB_USER, password: process.env.DB_PASSWORD, database: process.env.DB_NAME || 'postgres' });
      o.ssl = process.env.DB_CA ? { ca: process.env.DB_CA.replace(/\\n/g, '\n') } : (/supabase\.(com|co)$/.test(process.env.DB_HOST) ? { rejectUnauthorized: false } : true);
    } else o.connectionString = cs;
    pool = new Pool(o); pool.on('error', () => {});
  }
  return pool;
}
module.exports = { getPool };
