const { Client } = require('pg');
const { config } = require('dotenv');

config();

const sourceDatabase = process.env.SOURCE_DB_NAME || 'fremnatos';
const targetDatabase = process.env.DB_NAME || 'Contacts';

const baseConnection = {
  host: process.env.DB_HOST || '127.0.0.1',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  user: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'admin',
};

async function ensureTargetDatabase() {
  const client = new Client({ ...baseConnection, database: 'postgres' });
  await client.connect();

  const existing = await client.query(
    'SELECT 1 FROM pg_database WHERE datname = $1',
    [targetDatabase],
  );

  if (existing.rowCount === 0) {
    await client.query(`CREATE DATABASE "${targetDatabase.replace(/"/g, '""')}"`);
    console.log(`Created database ${targetDatabase}`);
  } else {
    console.log(`Database ${targetDatabase} already exists`);
  }

  await client.end();
}

async function ensureContactTable(client) {
  await client.query('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"');
  await client.query(`
    CREATE TABLE IF NOT EXISTS public.contact (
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

async function readSourceRows() {
  const source = new Client({ ...baseConnection, database: sourceDatabase });
  await source.connect();

  const sourceTable = await source.query(`
    SELECT to_regclass('public.contact') AS contact,
           to_regclass('public.contact_submissions') AS contact_submissions
  `);

  const tableName = sourceTable.rows[0].contact
    ? 'contact'
    : sourceTable.rows[0].contact_submissions
      ? 'contact_submissions'
      : null;

  if (!tableName) {
    await source.end();
    return [];
  }

  const rows = await source.query(`
    SELECT id, "fullName", "phoneNumber", email, "involvedMethod",
           "volunteerRole", subject, "createdAt"
    FROM public.${tableName}
    ORDER BY "createdAt" ASC
  `);

  await source.end();
  return rows.rows;
}

async function copyRows(rows) {
  const target = new Client({ ...baseConnection, database: targetDatabase });
  await target.connect();
  await ensureContactTable(target);

  let copied = 0;
  for (const row of rows) {
    const result = await target.query(
      `
        INSERT INTO public.contact (
          id, "fullName", "phoneNumber", email, "involvedMethod",
          "volunteerRole", subject, "createdAt"
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        ON CONFLICT (id) DO NOTHING
      `,
      [
        row.id,
        row.fullName,
        row.phoneNumber,
        row.email,
        row.involvedMethod,
        row.volunteerRole,
        row.subject,
        row.createdAt,
      ],
    );
    copied += result.rowCount;
  }

  await target.end();
  console.log(`Copied ${copied} rows from ${sourceDatabase} to ${targetDatabase}.`);
}

async function main() {
  await ensureTargetDatabase();
  const rows = await readSourceRows();
  await copyRows(rows);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
