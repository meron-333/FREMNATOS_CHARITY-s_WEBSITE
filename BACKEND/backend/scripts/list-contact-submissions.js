const { Client } = require('pg');
const { config } = require('dotenv');

config();

async function listContactSubmissions() {
  const client = new Client({
    host: process.env.DB_HOST || '127.0.0.1',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    user: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'admin',
    database: process.env.DB_NAME || 'fremnatos',
  });

  await client.connect();

  const result = await client.query(`
    SELECT id, "fullName", "phoneNumber", email, "involvedMethod", subject, "createdAt"
    FROM public.contacts
    ORDER BY "createdAt" DESC
    LIMIT 20
  `);

  if (result.rowCount === 0) {
    console.log('No contact submissions found.');
  } else {
    console.table(result.rows);
  }

  await client.end();
}

listContactSubmissions().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
