const { Client } = require('pg');
const { config } = require('dotenv');

config();

async function migrateContactTable() {
  const client = new Client({
    host: process.env.DB_HOST || '127.0.0.1',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    user: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'admin',
    database: process.env.DB_NAME || 'fremnatos',
  });

  await client.connect();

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

  const oldTable = await client.query(`
    SELECT to_regclass('public.contact_submissions') AS table_name
  `);

  if (oldTable.rows[0].table_name) {
    const result = await client.query(`
      INSERT INTO public.contact (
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
      FROM public.contact_submissions
      ON CONFLICT (id) DO NOTHING
    `);

    console.log(`Copied ${result.rowCount} rows into public.contact`);
  } else {
    console.log('No public.contact_submissions table found to copy from.');
  }

  await client.end();
}

migrateContactTable().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
