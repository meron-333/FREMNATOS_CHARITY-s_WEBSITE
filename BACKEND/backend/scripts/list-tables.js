const { Client } = require('pg');
const { config } = require('dotenv');

config();

async function listTables() {
  const client = new Client({
    host: process.env.DB_HOST || '127.0.0.1',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    user: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'admin',
    database: process.env.DB_NAME || 'fremnatos',
  });

  await client.connect();

  const result = await client.query(`
    SELECT table_schema, table_name
    FROM information_schema.tables
    WHERE table_schema NOT IN ('pg_catalog', 'information_schema')
    ORDER BY table_schema, table_name
  `);

  if (result.rowCount === 0) {
    console.log('No application tables found.');
  } else {
    result.rows.forEach((row) => {
      console.log(`${row.table_schema}.${row.table_name}`);
    });
  }

  await client.end();
}

listTables().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
