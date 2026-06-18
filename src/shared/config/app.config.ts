// [AI-GENERATED | skill: ms-new-skill | ticket: N/A | model: claude-opus-4-6]
import { registerAs } from '@nestjs/config';

export const appConfig = registerAs('app', () => ({
  host: process.env.HOST || '0.0.0.0',
  port: Number.parseInt(process.env.PORT || '3007', 10),
  nodeEnv: process.env.NODE_ENV || 'DEV',
  globalPrefix: process.env.GLOBAL_PREFIX || 'ms-finance',
  defaultQuotaAmount: Number.parseFloat(
    process.env.DEFAULT_QUOTA_AMOUNT || '3000',
  ),
}));

export const databaseConfig = registerAs('database', () => ({
  host: process.env.DB_HOST || 'localhost',
  port: Number.parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME || '',
  password: process.env.DB_PASSWORD || '',
  name: process.env.DB_NAME || 'ms_finance_dev',
  synchronize: process.env.DB_SYNCHRONIZE === 'true',
}));

export const externalServicesConfig = registerAs('external', () => ({
  notificationsUrl: process.env.MS_NOTIFICATIONS_URL || '',
  fileUrl: process.env.MS_FILE_URL || '',
  logsUrl: process.env.MS_LOGS_URL || '',
}));
