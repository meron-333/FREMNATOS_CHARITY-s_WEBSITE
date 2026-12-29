import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { config } from 'dotenv';

config();

const parseBoolean = (value: string | undefined, defaultValue: boolean): boolean => {
  if (value === undefined) {
    return defaultValue;
  }

  return value.toLowerCase() === 'true';
};

const databaseUrl = process.env.DATABASE_URL;

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  ...(databaseUrl
    ? { url: databaseUrl }
    : {
        host: process.env.DB_HOST || '127.0.0.1',
        port: parseInt(process.env.DB_PORT || '5432', 10),
        username: process.env.DB_USERNAME || 'postgres',
        password: process.env.DB_PASSWORD || 'admin',
        database: process.env.DB_NAME || 'fremnatos',
      }),
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  synchronize: parseBoolean(
    process.env.DB_SYNCHRONIZE,
    process.env.NODE_ENV !== 'production',
  ),
  logging: parseBoolean(
    process.env.DB_LOGGING,
    process.env.NODE_ENV === 'development',
  ),
  ssl: parseBoolean(process.env.DB_SSL, false)
    ? { rejectUnauthorized: false }
    : false,
};

export const jwtConfig = {
  secret: process.env.JWT_SECRET || 'your-super-secret-key-change-in-production',
  signOptions: { expiresIn: '7d' as const },
};

export const corsConfig = {
  origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:5173'],
  credentials: true,
};

export const appConfig = {
  port: parseInt(process.env.PORT || '3000'),
  env: process.env.NODE_ENV || 'development',
};
