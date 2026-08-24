import 'reflect-metadata';
import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';

dotenv.config();

const isUri = Boolean(process.env.DB_URI);

export default new DataSource({
    type: 'postgres',
    ...(isUri
        ? {
              url: process.env.DB_URI,
              ssl:
                  process.env.DB_SSL === 'true' || process.env.DB_URI?.includes('supabase.co')
                      ? { rejectUnauthorized: false }
                      : undefined,
          }
        : {
              host: process.env.DB_HOST,
              port: Number(process.env.DB_PORT || 5432),
              username: process.env.DB_USER,
              password: process.env.DB_PASS,
              database: process.env.DB_NAME,
              ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
          }),

    entities: ['src/**/*.entity.ts'],
    migrations: ['src/database/migrations/*.ts'],

    synchronize: false, // Never use synchronize in prod — always run explicit migrations!
    logging: true,
});