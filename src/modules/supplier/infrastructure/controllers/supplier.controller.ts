// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-001-alta-proveedor.md
//  | ticket: #001 #002 #003 | model: claude-opus-4-6]
import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Put,
  Query,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import type { FastifyRequest } from 'fastify';
import { MESSAGES } from '../../../../shared/constants/messages';
import { CreateSupplierCommand } from '../../application/commands/create-supplier/create-supplier.command';
import { CreateSupplierDto } from '../../application/commands/create-supplier/create-supplier.dto';
import { ResetQuotaCommand } from '../../application/commands/reset-quota/reset-quota.command';
import { ResetQuotaDto } from '../../application/commands/reset-quota/reset-quota.dto';
import { ToggleSupplierStatusCommand } from '../../application/commands/toggle-supplier-status/toggle-supplier-status.command';
import { ToggleSupplierStatusDto } from '../../application/commands/toggle-supplier-status/toggle-supplier-status.dto';
import { UpdateSupplierCommand } from '../../application/commands/update-supplier/update-supplier.command';
import { UpdateSupplierDto } from '../../application/commands/update-supplier/update-supplier.dto';
import { FindAllSuppliersQuery } from '../../application/queries/find-all-suppliers/find-all-suppliers.query';
import { FindSupplierByIdQuery } from '../../application/queries/find-supplier-by-id/find-supplier-by-id.query';
import { GetSupplierAuditQuery } from '../../application/queries/get-supplier-audit/get-supplier-audit.query';

@Controller('supplier')
export class SupplierController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  // ── FASE 1: Alta ──

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateSupplierDto, @Req() req: FastifyRequest) {
    const userId = req.headers['x-info-user'] as string;
    if (!userId) {
      throw new UnauthorizedException(MESSAGES.ERR_401);
    }

    return this.commandBus.execute(new CreateSupplierCommand(dto, userId));
  }

  // ── FASE 4: Auditoría ── [FEAT #006]

  @Get('audit')
  async findAllAudit(
    @Query('page') pageRaw: string,
    @Query('limit') limitRaw: string,
    @Query('search') search?: string,
    @Req() req?: FastifyRequest,
  ) {
    const userId = req?.headers['x-info-user'] as string;
    if (!userId) {
      throw new UnauthorizedException(MESSAGES.ERR_401);
    }

    // Validar page (obligatorio)
    if (!pageRaw || pageRaw.trim() === '') {
      throw new BadRequestException(MESSAGES.PAGE_REQUIRED);
    }
    const page = Number(pageRaw);
    if (!Number.isInteger(page) || page < 1) {
      throw new BadRequestException(MESSAGES.PAGE_REQUIRED);
    }

    // Validar limit (obligatorio)
    if (!limitRaw || limitRaw.trim() === '') {
      throw new BadRequestException(MESSAGES.LIMIT_REQUIRED);
    }
    const limit = Number(limitRaw);
    if (!Number.isInteger(limit) || limit < 1) {
      throw new BadRequestException(MESSAGES.LIMIT_REQUIRED);
    }

    const safeLimit = Math.min(limit, 100);

    return this.queryBus.execute(
      new GetSupplierAuditQuery(page, safeLimit, search),
    );
  }

  // ── FASE 5: Reinicio de cupos ── [FEAT #008]

  @Post('reset-quota')
  @HttpCode(HttpStatus.CREATED)
  async resetQuota(@Body() dto: ResetQuotaDto, @Req() req: FastifyRequest) {
    const userId = req.headers['x-info-user'] as string;
    if (!userId) {
      throw new UnauthorizedException(MESSAGES.ERR_401);
    }

    return this.commandBus.execute(new ResetQuotaCommand(dto.year, userId));
  }

  // ── FASE 2: Consulta ──

  @Get()
  async findAll(
    @Query('page') pageRaw: string,
    @Query('limit') limitRaw: string,
    @Query('search') search?: string,
    @Query('status') status?: string,
    @Req() req?: FastifyRequest,
  ) {
    const userId = req?.headers['x-info-user'] as string;
    if (!userId) {
      throw new UnauthorizedException(MESSAGES.ERR_401);
    }

    // Validar page
    if (!pageRaw || pageRaw.trim() === '') {
      throw new BadRequestException(MESSAGES.PAGE_REQUIRED);
    }
    const page = Number(pageRaw);
    if (!Number.isInteger(page) || page < 1) {
      throw new BadRequestException(MESSAGES.PAGE_REQUIRED);
    }

    // Validar limit
    if (!limitRaw || limitRaw.trim() === '') {
      throw new BadRequestException(MESSAGES.LIMIT_REQUIRED);
    }
    const limit = Number(limitRaw);
    if (!Number.isInteger(limit) || limit < 1) {
      throw new BadRequestException(MESSAGES.LIMIT_REQUIRED);
    }

    // Limitar a max 100
    const safeLimit = Math.min(limit, 100);

    return this.queryBus.execute(
      new FindAllSuppliersQuery(page, safeLimit, search, status),
    );
  }

  @Get(':id')
  async findById(
    @Param('id', ParseUUIDPipe) id: string,
    @Req() req: FastifyRequest,
  ) {
    const userId = req.headers['x-info-user'] as string;
    if (!userId) {
      throw new UnauthorizedException(MESSAGES.ERR_401);
    }

    return this.queryBus.execute(new FindSupplierByIdQuery(id));
  }

  // ── FASE 3: Modificación ──

  @Put(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateSupplierDto,
    @Req() req: FastifyRequest,
  ) {
    const userId = req.headers['x-info-user'] as string;
    if (!userId) {
      throw new UnauthorizedException(MESSAGES.ERR_401);
    }

    return this.commandBus.execute(new UpdateSupplierCommand(id, dto, userId));
  }

  @Patch(':id/status')
  async toggleStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ToggleSupplierStatusDto,
    @Req() req: FastifyRequest,
  ) {
    const userId = req.headers['x-info-user'] as string;
    if (!userId) {
      throw new UnauthorizedException(MESSAGES.ERR_401);
    }

    return this.commandBus.execute(
      new ToggleSupplierStatusCommand(id, dto, userId),
    );
  }
}
