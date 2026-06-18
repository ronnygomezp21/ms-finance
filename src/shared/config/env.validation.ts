// [AI-GENERATED | skill: ms-new-skill | ticket: N/A | model: claude-opus-4-6]
import { plainToInstance } from 'class-transformer';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  validateSync,
} from 'class-validator';

export class EnvironmentVariables {
  @IsString()
  @IsOptional()
  NODE_ENV: string = 'DEV';

  @IsString()
  @IsOptional()
  HOST: string = '0.0.0.0';

  @IsString()
  @IsOptional()
  PORT: string = '3007';

  @IsString()
  @IsOptional()
  GLOBAL_PREFIX: string = 'ms-finance';

  @IsString()
  @IsNotEmpty()
  DB_HOST!: string;

  @IsString()
  @IsOptional()
  DB_PORT: string = '5432';

  @IsString()
  @IsNotEmpty()
  DB_NAME!: string;

  @IsString()
  @IsNotEmpty()
  DB_USERNAME!: string;

  @IsString()
  @IsNotEmpty()
  DB_PASSWORD!: string;

  @IsString()
  @IsOptional()
  DB_SYNCHRONIZE: string = 'false';

  @IsString()
  @IsOptional()
  DEFAULT_QUOTA_AMOUNT: string = '3000';

  @IsString()
  @IsOptional()
  MS_NOTIFICATIONS_URL: string = '';

  @IsString()
  @IsOptional()
  MS_FILE_URL: string = '';

  @IsString()
  @IsOptional()
  MS_LOGS_URL: string = '';
}

export function validate(config: Record<string, unknown>) {
  const validatedConfig = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });
  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });
  if (errors.length > 0) {
    throw new Error(`Config validation error: ${errors.toString()}`);
  }
  return validatedConfig;
}
