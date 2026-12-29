const { Client } = require('pg');
const { config } = require('dotenv');

config();

async function inspectContactTables() {
  const client = new Client({
    host: process.env.DB_HOST || '127.0.0.1',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    user: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'admin',
    database: process.env.DB_NAME || 'fremnatos',
  });

  await client.connect();

  const connection = await client.query(`
    SELECT
      current_database() AS database,
      current_user AS username,
      inet_server_addr() AS server_address,
      inet_server_port() AS server_port
  `);

  console.table(connection.rows);

  const tables = await client.query(`
    SELECT table_schema, table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
      AND table_name ILIKE '%contact%'
    ORDER BY table_name
  `);

  console.table(tables.rows);

  for (const table of tables.rows) {
    const count = await client.query(
      `SELECT COUNT(*)::int AS rows FROM "${table.table_schema}"."${table.table_name}"`,
    );
    console.log(`${table.table_schema}.${table.table_name}: ${count.rows[0].rows} rows`);
  }

  await client.end();
}

inspectContactTables().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
