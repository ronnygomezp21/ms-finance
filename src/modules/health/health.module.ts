// [AI-GENERATED | skill: ms-new-skill | ticket: N/A | model: claude-opus-4-6]
import { Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';
import { HealthController } from './infrastructure/controllers/health.controller';

@Module({
  imports: [TerminusModule],
  controllers: [HealthController],
})
export class HealthModule { }
