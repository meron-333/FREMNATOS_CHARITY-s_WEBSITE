# Freminatos Backend

NestJS backend for the Freminatos Charity project, backed by PostgreSQL and TypeORM.

## What is already wired

- PostgreSQL via TypeORM
- Swagger at `/api/docs`
- Global validation, logging, and exception handling
- JWT authentication

## Environment setup

This backend reads its database config from `.env`.

Included files:

- `.env.example`: reference values
- `.env`: local development defaults

The default local database settings are:

```env
DB_HOST=127.0.0.1
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=admin
DB_NAME=fremnatos
```

You can also use a single connection string instead:

```env
DATABASE_URL=postgresql://postgres:admin@127.0.0.1:5432/fremnatos
```

## Option 1: Run PostgreSQL with Docker

If Docker is installed on your machine:

```bash
npm run db:up
```

That starts a PostgreSQL 16 container using the values from `.env`.

Useful commands:

```bash
npm run db:logs
npm run db:down
```

## Option 2: Use a local PostgreSQL installation

If you install PostgreSQL directly on Windows:

1. Create a database named `fremnatos`.
2. Make sure the username and password match your `.env`.
3. Confirm PostgreSQL is listening on port `5432`, or update `DB_PORT`.

Example SQL:

```sql
CREATE DATABASE fremnatos;
```

Or run the helper script:

```bash
npm run db:create
```

## Connect with pgAdmin

pgAdmin does not replace PostgreSQL; it is the tool you use to view and manage the PostgreSQL server.

Create/register a server in pgAdmin with these values:

```text
Host name/address: 127.0.0.1
Port: 5432
Maintenance database: postgres
Username: postgres
Password: admin
```

Then create the app database if it does not exist:

1. Open the registered server.
2. Right-click `Databases`.
3. Choose `Create` > `Database`.
4. Set the database name to `fremnatos`.
5. Save.

These values must match `BACKEND/backend/.env`.

## Install dependencies

```bash
npm install
```

## Start the backend

```bash
npm run start:dev
```

Swagger should then be available at:

```text
http://localhost:3000/api/docs
```

## Notes

- In development, `DB_SYNCHRONIZE=true` lets TypeORM create/update tables automatically.
- In production, set `DB_SYNCHRONIZE=false` and use migrations instead.
- If the app cannot connect, check your `.env` values first.
