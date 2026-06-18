// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-003-modificacion-proveedor.md
//  | ticket: #003 | model: claude-opus-4-6]
import {
  BadRequestException,
  ConflictException,
  Inject,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { CommandHandler, type ICommandHandler } from '@nestjs/cqrs';
import { plainToInstance } from 'class-transformer';
import type { DeepPartial } from 'typeorm';
import { MESSAGES } from '../../../../../shared/constants/messages';
import type { SupplierAuditEntity } from '../../../domain/entities/supplier-audit.entity';
import type { SupplierEntity } from '../../../domain/entities/supplier.entity';
import {
  type ISupplierRepository,
  SUPPLIER_REPOSITORY,
} from '../../../domain/repositories/supplier.repository.interface';
import { SupplierDetailVm } from '../../queries/find-supplier-by-id/supplier-detail.vm';
import { extractFirstTenDigits } from '../../helpers/ecuadorian-id-validator';
import { validateIdentificationTypeRules } from '../../helpers/identification-type-rules';
import { UpdateSupplierCommand } from './update-supplier.command';
import type {
  CreateContactDto,
  CreateRetentionDto,
} from '../create-supplier/create-supplier.dto';

@CommandHandler(UpdateSupplierCommand)
export class UpdateSupplierHandler
  implements ICommandHandler<UpdateSupplierCommand> {
  private readonly logger = new Logger(UpdateSupplierHandler.name);

  constructor(
    @Inject(SUPPLIER_REPOSITORY)
    private readonly supplierRepo: ISupplierRepository,
  ) { }

  async execute(command: UpdateSupplierCommand) {
    const { id, dto, userId } = command;

    const existingSupplier = await this.supplierRepo.findById(id);
    if (!existingSupplier) {
      throw new NotFoundException(MESSAGES.SUPPLIER_NOT_FOUND);
    }

    // ── 1. Validar campos de identificación protegidos ──
    if (
      dto.identification &&
      dto.identification !== existingSupplier.identification
    ) {
      throw new BadRequestException(
        MESSAGES.SUPPLIER_IDENTIFICATION_NOT_EDITABLE,
      );
    }
    if (
      dto.identificationType &&
      JSON.stringify(dto.identificationType) !==
      JSON.stringify(existingSupplier.identificationType)
    ) {
      throw new BadRequestException(
        MESSAGES.SUPPLIER_IDENTIFICATION_NOT_EDITABLE,
      );
    }

    // ── 2. Revalidar combinación contributorType × residency × identificationType ──
    // Si contributorType o residency cambian, la nueva combinación debe ser válida
    // contra el identificationType fijo del proveedor.
    validateIdentificationTypeRules({
      contributorType: dto.contributorType,
      residency: dto.residency,
      identificationType: existingSupplier.identificationType,
    });

    // ── 3. Verificar duplicidad por los 10 primeros dígitos (excluyendo este proveedor) ──
    const tenDigits = extractFirstTenDigits(existingSupplier.identification);
    if (tenDigits) {
      const duplicateTen =
        await this.supplierRepo.findByFirstTenDigits(tenDigits);
      if (duplicateTen && duplicateTen.id !== id) {
        throw new ConflictException(MESSAGES.SUPPLIER_DUPLICATE_TEN_DIGITS);
      }
    }

    // ── 4. Verificar duplicidad por nombre similar (excluyendo este proveedor) ──
    const similarSupplier = await this.supplierRepo.findByNameSimilarity(
      dto.name,
    );
    if (similarSupplier && similarSupplier.id !== id) {
      throw new ConflictException(
        `${MESSAGES.SUPPLIER_NAME_DUPLICATE}: ${similarSupplier.supplierCode} - ${similarSupplier.name}`,
      );
    }

    // ── 5. Validar contacto con email (RN-05) + unicidad ── [BUGFIX #005]
    const hasContactWithEmail = dto.contacts.some((c: { email1: string }) => c.email1);
    if (!hasContactWithEmail) {
      throw new BadRequestException(MESSAGES.SUPPLIER_CONTACT_EMAIL_REQUIRED);
    }

    const contactEmails = dto.contacts
      .filter((c: { email1: string }) => c.email1)
      .map((c: { email1: string }) => c.email1);
    const existingContact = await this.supplierRepo.findContactByEmails(contactEmails, id);
    if (existingContact) {
      throw new BadRequestException(MESSAGES.SUPPLIER_CONTACT_EMAIL_DUPLICATE);
    }

    // ── 6. Recalcular Cupo si cambia frecuencia ──
    let quotaAssigned = dto.quotaAssigned ?? existingSupplier.quotaAssigned;
    if (dto.frequency.name.toLowerCase() === 'permanente') {
      quotaAssigned = 0;
    } else if (
      dto.frequency.name.toLowerCase() === 'ocasional' &&
      dto.quotaAssigned == null
    ) {
      quotaAssigned = 3000;
    }

    // ── 7. Mapear datos a actualizar ──
    const updateData: DeepPartial<SupplierEntity> = {
      name: dto.name,
      commercialName: dto.commercialName || null,
      contributorType: dto.contributorType,
      frequency: dto.frequency,
      residency: dto.residency,
      classification: dto.classification,
      country: dto.country,
      activityType: dto.activityType,

      province: dto.province || null,
      residentPaymentType: dto.residentPaymentType || null,
      fiscalRegimeType: dto.fiscalRegimeType || null,
      applyDoubleTaxation: dto.applyDoubleTaxation ?? null,
      applyLegalRegulations: dto.applyLegalRegulations ?? null,

      fiscalAddress: dto.fiscalAddress,
      city: dto.city,
      email: dto.email,
      phoneType: dto.phoneType || null,
      phoneNumber: dto.phoneNumber || null,

      taxpayerCategory: dto.taxpayerCategory || null,
      largeTaxpayer: dto.largeTaxpayer ?? false,
      nonProfit: dto.nonProfit ?? false,
      qualifiedArtisan: dto.qualifiedArtisan ?? false,
      accountingRequired: dto.accountingRequired ?? false,

      serviceType: dto.serviceType || null,
      goodType: dto.goodType || null,

      paymentMethod: dto.paymentMethod,
      paymentDays: dto.paymentDays ?? 0,
      bankCountry: dto.bankCountry || null,
      currency: dto.currency || 'USD',
      bankIdClassifier: dto.bankIdClassifier || '022',
      bankName: dto.bankName || null,
      accountType: dto.accountType || null,
      accountNumber: dto.accountNumber || null,
      accountHolder: dto.accountHolder || null,
      paymentId: dto.paymentId || null,
      paymentIdType: dto.paymentIdType || null,
      thirdPartyPayment: dto.thirdPartyPayment ?? false,
      externalPayment: !!dto.externalPayment, // [BUGFIX #004] derivado del objeto
      paymentEmail1: dto.paymentEmail1,
      paymentEmail2: dto.paymentEmail2 || null,

      quotaAssigned,
    };

    // ── 8. Generar auditoría de campos simples y JSONB ──
    const auditRecords: DeepPartial<SupplierAuditEntity>[] = [];

    for (const key of Object.keys(updateData)) {
      const field = key as keyof SupplierEntity;
      const newValue = updateData[field];
      const previousValue = existingSupplier[field];

      let prevStr = '';
      let newStr = '';

      if (typeof newValue === 'object' && newValue !== null) {
        prevStr = previousValue ? JSON.stringify(previousValue) : '';
        newStr = JSON.stringify(newValue);
      } else {
        prevStr = previousValue != null ? String(previousValue) : '';
        newStr = newValue != null ? String(newValue) : '';
      }

      if (prevStr !== newStr) {
        auditRecords.push({
          supplierId: id,
          fieldChanged: field,
          previousValue: prevStr || null,
          newValue: newStr || null,
          reason: dto.reason,
          modifiedBy: userId,
        });
      }
    }

    // ── 9. Formatear arreglos de relaciones (Reemplazo Completo) ──
    const contacts = dto.contacts.map((c: CreateContactDto) => ({
      contactType: c.contactType,
      name: c.name || null,
      position: c.position || null, // [BUGFIX #002 | skill: ms-bugfix-skill]
      phoneType: c.phoneType || null,
      phoneNumber: c.phoneNumber || null,
      email1: c.email1,
      email2: c.email2 || null,
    }));

    // [BUGFIX #003 | skill: ms-bugfix-skill] — lógica condicional upsert/delete
    let thirdPartyAccounts: { beneficiary: string; identificationType: string; paymentId: string; bankName: string; accountType: string; accountNumber: string }[] | undefined;

    if (dto.thirdPartyPayment === false) {
      // thirdPartyPayment = false → eliminar registro existente
      thirdPartyAccounts = [];
    } else if (dto.thirdPartyPayment === true && dto.thirdPartyAccount) {
      // thirdPartyPayment = true + datos → crear o actualizar
      thirdPartyAccounts = [{
        beneficiary: dto.thirdPartyAccount.beneficiary,
        identificationType: dto.thirdPartyAccount.identificationType,
        paymentId: dto.thirdPartyAccount.paymentId,
        bankName: dto.thirdPartyAccount.bankName,
        accountType: dto.thirdPartyAccount.accountType,
        accountNumber: dto.thirdPartyAccount.accountNumber,
      }];
    }

    // [BUGFIX #004 | skill: ms-bugfix-skill] — lógica condicional upsert/delete
    let externalPayments: { swiftCode: string; shippingCosts: string; reference: string; relationship: string; hasIntermediaryBank: boolean; intermediarySwiftCode: string | null }[] | undefined;

    if (!dto.externalPayment) {
      // no viene objeto → eliminar registro existente
      externalPayments = [];
    } else {
      // viene objeto → crear o actualizar
      externalPayments = [{
        swiftCode: dto.externalPayment.swiftCode,
        shippingCosts: dto.externalPayment.shippingCosts,
        reference: dto.externalPayment.reference,
        relationship: dto.externalPayment.relationship,
        hasIntermediaryBank: dto.externalPayment.hasIntermediaryBank,
        intermediarySwiftCode: dto.externalPayment.intermediarySwiftCode || null,
      }];
    }

    const retentions = (dto.retentions || []).map((r: CreateRetentionDto) => ({
      status: r.status,
      effectiveDate: r.effectiveDate,
      regulatoryEntity: r.regulatoryEntity,
      retentionType: r.retentionType,
      retentionCode: r.retentionCode,
    }));

    // ── 10. Ejecutar transacción en repositorio ──
    const updatedSupplier = await this.supplierRepo.update(
      id,
      updateData,
      auditRecords,
      contacts,
      thirdPartyAccounts,
      externalPayments,
      retentions,
    );

    this.logger.log(`Proveedor actualizado: ${updatedSupplier.id}`);

    return plainToInstance(SupplierDetailVm, updatedSupplier, {
      excludeExtraneousValues: true,
    });
  }
}
