const { Client } = require('pg');
const { config } = require('dotenv');

config();

const databaseName = process.env.DB_NAME || 'fremnatos';

async function createDatabase() {
  const client = new Client({
    host: process.env.DB_HOST || '127.0.0.1',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    user: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'admin',
    database: 'postgres',
  });

  await client.connect();

  const existingDatabase = await client.query(
    'SELECT 1 FROM pg_database WHERE datname = $1',
    [databaseName],
  );

  if (existingDatabase.rowCount === 0) {
    await client.query(`CREATE DATABASE "${databaseName.replace(/"/g, '""')}"`);
    console.log(`Created database ${databaseName}`);
  } else {
    console.log(`Database ${databaseName} already exists`);
  }

  await client.end();
}

createDatabase().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
