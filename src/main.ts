// [AI-GENERATED | skill: ms-new-skill | ticket: N/A | model: claude-opus-4-6]
import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  type NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './shared/helpers/http-exception.filter';
import { StandardResponseInterceptor } from './shared/helpers/response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
  );

  const configService = app.get(ConfigService);
  const host = configService.get<string>('app.host', '0.0.0.0');
  const port = configService.get<number>('app.port', 3007);
  const globalPrefix = configService.get<string>(
    'app.globalPrefix',
    'ms-finance',
  );

  app.setGlobalPrefix(globalPrefix);
  app.enableCors({
    origin: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'x-info-user',
      'x-api-key',
    ],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalInterceptors(new StandardResponseInterceptor());
  app.useGlobalFilters(new AllExceptionsFilter());

  process.env.TZ = 'America/Guayaquil';

  await app.listen(port, host);
  Logger.log(
    `MS-FINANCE iniciado en ${host}:${port}/${globalPrefix}`,
    'Bootstrap',
  );
}

bootstrap();
