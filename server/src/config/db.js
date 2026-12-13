import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const envPath = path.resolve(__dirname, '../../.env');

// Always load server/.env regardless of the caller's working directory
dotenv.config({ path: envPath });

const getDatabaseMeta = () => {
  const rawUrl = process.env.DATABASE_URL;
  if (!rawUrl) {
    return { databaseName: 'campus_nexa_fsd', port: '3306' };
  }
  try {
    const parsed = new URL(rawUrl);
    return {
      databaseName: parsed.pathname.replace(/^\//, '') || 'campus_nexa_fsd',
      port: parsed.port || '3306',
    };
  } catch {
    return { databaseName: 'campus_nexa_fsd', port: '3306' };
  }
};

const globalForPrisma = globalThis;

export const prisma =
  globalForPrisma.__campusNexaPrisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.__campusNexaPrisma = prisma;
}

export const connectDB = async () => {
  if (!process.env.DATABASE_URL) {
    console.error(`[MySQL Configuration Error] DATABASE_URL is not defined. Checked ${envPath}`);
    process.exit(1);
  }

  const { databaseName, port } = getDatabaseMeta();

  try {
    await prisma.$connect();
    console.log(`[MySQL] Connected to ${databaseName} database on port ${port}`);
  } catch (err) {
    console.error('[MySQL Connection Error] Failed to connect to MySQL via Prisma:', err);
    process.exit(1);
  }
};

export default prisma;
