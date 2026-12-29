const { Client } = require('pg');
const { config } = require('dotenv');

config();

const databaseName = process.env.DB_NAME || 'fremnatos';

const connection = {
  host: process.env.DB_HOST || '127.0.0.1',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  user: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'admin',
  database: databaseName,
};

async function ensureContactsTable(client) {
  await client.query('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"');
  await client.query(`
    CREATE TABLE IF NOT EXISTS public.contacts (
      id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
      "fullName" character varying NOT NULL,
      "phoneNumber" character varying NOT NULL,
      email character varying NOT NULL,
      "involvedMethod" character varying,
      "volunteerRole" character varying,
      subject character varying,
      "createdAt" timestamp without time zone NOT NULL DEFAULT now()
    )
  `);
}

async function copyFromTable(client, tableName) {
  const exists = await client.query('SELECT to_regclass($1) AS table_name', [
    `public.${tableName}`,
  ]);

  if (!exists.rows[0].table_name) {
    return 0;
  }

  const result = await client.query(`
    INSERT INTO public.contacts (
      id,
      "fullName",
      "phoneNumber",
      email,
      "involvedMethod",
      "volunteerRole",
      subject,
      "createdAt"
    )
    SELECT
      id,
      "fullName",
      "phoneNumber",
      email,
      "involvedMethod",
      "volunteerRole",
      subject,
      "createdAt"
    FROM public.${tableName}
    ON CONFLICT (id) DO NOTHING
  `);

  return result.rowCount;
}

async function migrateToContactsTable() {
  const client = new Client(connection);
  await client.connect();

  await ensureContactsTable(client);

  const copiedFromContact = await copyFromTable(client, 'contact');
  const copiedFromSubmissions = await copyFromTable(client, 'contact_submissions');

  const count = await client.query('SELECT COUNT(*)::int AS rows FROM public.contacts');

  console.log(`Database: ${databaseName}`);
  console.log(`Copied from public.contact: ${copiedFromContact}`);
  console.log(`Copied from public.contact_submissions: ${copiedFromSubmissions}`);
  console.log(`public.contacts rows: ${count.rows[0].rows}`);

  await client.end();
}

migrateToContactsTable().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
