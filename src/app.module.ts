// [AI-GENERATED | skill: ms-new-skill | ticket: N/A | model: claude-opus-4-6]
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HealthModule } from './modules/health/health.module';
import { SupplierAuditEntity } from './modules/supplier/domain/entities/supplier-audit.entity';
import { SupplierContactEntity } from './modules/supplier/domain/entities/supplier-contact.entity';
import { SupplierExternalPaymentEntity } from './modules/supplier/domain/entities/supplier-external-payment.entity';
import { SupplierQuotaHistoryEntity } from './modules/supplier/domain/entities/supplier-quota-history.entity';
import { SupplierRetentionEntity } from './modules/supplier/domain/entities/supplier-retention.entity';
import { SupplierThirdPartyAccountEntity } from './modules/supplier/domain/entities/supplier-third-party-account.entity';
import { SupplierEntity } from './modules/supplier/domain/entities/supplier.entity';
import { SupplierModule } from './modules/supplier/supplier.module';
import { appConfig, databaseConfig } from './shared/config/app.config';
import { validate } from './shared/config/env.validation';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, databaseConfig],
      validate,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres' as const,
        host: configService.get<string>('database.host'),
        port: configService.get<number>('database.port'),
        username: configService.get<string>('database.username'),
        password: configService.get<string>('database.password'),
        database: configService.get<string>('database.name'),
        schema: 'accounting',
        synchronize: configService.get<boolean>('database.synchronize'),
        entities: [
          SupplierEntity,
          SupplierContactEntity,
          SupplierThirdPartyAccountEntity,
          SupplierExternalPaymentEntity,
          SupplierRetentionEntity,
          SupplierAuditEntity,
          SupplierQuotaHistoryEntity,
        ],
      }),
    }),
    SupplierModule,
    HealthModule,
  ],
})
export class AppModule {}
