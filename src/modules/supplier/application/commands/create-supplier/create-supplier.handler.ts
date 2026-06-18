// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-001-alta-proveedor.md
//  | ticket: #001 #003 | model: claude-opus-4-6]
import {
  BadRequestException,
  ConflictException,
  Inject,
  Logger,
} from '@nestjs/common';
import { CommandHandler, type ICommandHandler } from '@nestjs/cqrs';
import {
  type ISupplierRepository,
  SUPPLIER_REPOSITORY,
} from '../../../domain/repositories/supplier.repository.interface';
import {
  extractFirstTenDigits,
  validateIdentification,
} from '../../helpers/ecuadorian-id-validator';
import { validateIdentificationTypeRules } from '../../helpers/identification-type-rules';
import { CreateSupplierCommand } from './create-supplier.command';
import { MESSAGES } from '../../../../../shared/constants/messages';

@CommandHandler(CreateSupplierCommand)
export class CreateSupplierHandler
  implements ICommandHandler<CreateSupplierCommand>
{
  private readonly logger = new Logger(CreateSupplierHandler.name);

  constructor(
    @Inject(SUPPLIER_REPOSITORY)
    private readonly supplierRepo: ISupplierRepository,
  ) {}

  async execute(command: CreateSupplierCommand) {
    const { dto, userId } = command;

    // ── 1. Validar tipo de identificación vs tipo persona × residencia ──
    validateIdentificationTypeRules(dto);

    // ── 2. Validar dígito verificador (solo cédula/RUC ecuatoriano) ──
    if (dto.residency.name !== 'Extranjero') {
      const idResult = validateIdentification(
        dto.identification,
        dto.identificationType.name,
      );
      if (!idResult.valid) {
        throw new BadRequestException(
          idResult.message || MESSAGES.SUPPLIER_INVALID_RUC,
        );
      }
    }

    // ── 3. Verificar unicidad de identificación ──
    const existing = await this.supplierRepo.findByIdentification(
      dto.identification,
    );
    if (existing) {
      throw new ConflictException(MESSAGES.SUPPLIER_ALREADY_EXISTS);
    }

    // ── 4. Verificar duplicidad por los 10 primeros dígitos ──
    const tenDigits = extractFirstTenDigits(
      dto.identification,
    );
    if (tenDigits) {
      const duplicateTen =
        await this.supplierRepo.findByFirstTenDigits(tenDigits);
      if (duplicateTen) {
        throw new ConflictException(
          MESSAGES.SUPPLIER_DUPLICATE_TEN_DIGITS,
        );
      }
    }

    // ── 5. Verificar duplicidad por nombre similar (pg_trgm) ──
    const similarSupplier =
      await this.supplierRepo.findByNameSimilarity(dto.name);
    if (similarSupplier) {
      throw new ConflictException(
        `${MESSAGES.SUPPLIER_NAME_DUPLICATE}: ${similarSupplier.supplierCode} - ${similarSupplier.name}`,
      );
    }

    // ── 6. Validar contacto con email (RN-05) + unicidad ── [BUGFIX #005]
    const hasContactWithEmail = dto.contacts.some((c) => c.email1);
    if (!hasContactWithEmail) {
      throw new BadRequestException(MESSAGES.SUPPLIER_CONTACT_EMAIL_REQUIRED);
    }

    const contactEmails = dto.contacts
      .filter((c) => c.email1)
      .map((c) => c.email1);
    const existingContact = await this.supplierRepo.findContactByEmails(contactEmails);
    if (existingContact) {
      throw new BadRequestException(MESSAGES.SUPPLIER_CONTACT_EMAIL_DUPLICATE);
    }

    // ── 7. Generar código secuencial ──
    const supplierCode = await this.supplierRepo.generateSupplierCode();

    // ── 8. Forzar cupo según frecuencia ──
    let quotaAssigned = dto.quotaAssigned ?? 3000;
    if (
      dto.frequency.name.toLowerCase() === 'permanente'
    ) {
      quotaAssigned = 0;
    } else if (
      dto.frequency.name.toLowerCase() === 'ocasional' &&
      dto.quotaAssigned == null
    ) {
      quotaAssigned = 3000;
    }
    const quotaBalance = quotaAssigned;

    // ── 9. Persistir con relaciones en cascade ──
    const supplier = await this.supplierRepo.create({
      // Datos generales
      supplierCode,
      name: dto.name,
      commercialName: dto.commercialName || null,
      contributorType: dto.contributorType,
      identificationType: dto.identificationType,
      identification: dto.identification,
      frequency: dto.frequency,
      status: 'ACTIVO',
      residency: dto.residency,
      classification: dto.classification,
      country: dto.country,
      activityType: dto.activityType,

      // Condicionales por residencia
      province: dto.province || null,
      residentPaymentType: dto.residentPaymentType || null,
      fiscalRegimeType: dto.fiscalRegimeType || null,
      applyDoubleTaxation: dto.applyDoubleTaxation ?? null,
      applyLegalRegulations: dto.applyLegalRegulations ?? null,

      // Dirección
      fiscalAddress: dto.fiscalAddress,
      city: dto.city,
      email: dto.email,
      phoneType: dto.phoneType || null,
      phoneNumber: dto.phoneNumber || null,

      // Fiscales nacionales
      taxpayerCategory: dto.taxpayerCategory || null,
      largeTaxpayer: dto.largeTaxpayer ?? false,
      nonProfit: dto.nonProfit ?? false,
      qualifiedArtisan: dto.qualifiedArtisan ?? false,
      accountingRequired: dto.accountingRequired ?? false,

      // Tipo de actividad (jsonb arrays)
      serviceType: dto.serviceType || null,
      goodType: dto.goodType || null,

      // Bancarios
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

      // Cupo
      quotaAssigned,
      totalBilled: 0,
      quotaBalance,

      // Auditoría
      createdBy: userId,

      // Relaciones (TypeORM cascade)
      contacts: dto.contacts.map((c) => ({
        contactType: c.contactType,
        name: c.name || null,
        position: c.position || null, // [BUGFIX #002 | skill: ms-bugfix-skill]
        phoneType: c.phoneType || null,
        phoneNumber: c.phoneNumber || null,
        email1: c.email1,
        email2: c.email2 || null,
      })),
      // [BUGFIX #003 | skill: ms-bugfix-skill] — objeto único envuelto en arreglo
      thirdPartyAccounts: dto.thirdPartyAccount ? [{
        beneficiary: dto.thirdPartyAccount.beneficiary,
        identificationType: dto.thirdPartyAccount.identificationType,
        paymentId: dto.thirdPartyAccount.paymentId,
        bankName: dto.thirdPartyAccount.bankName,
        accountType: dto.thirdPartyAccount.accountType,
        accountNumber: dto.thirdPartyAccount.accountNumber,
      }] : [],
      // [BUGFIX #004 | skill: ms-bugfix-skill] — objeto único envuelto en arreglo
      externalPayments: dto.externalPayment ? [{
        swiftCode: dto.externalPayment.swiftCode,
        shippingCosts: dto.externalPayment.shippingCosts,
        reference: dto.externalPayment.reference,
        relationship: dto.externalPayment.relationship,
        hasIntermediaryBank: dto.externalPayment.hasIntermediaryBank,
        intermediarySwiftCode: dto.externalPayment.intermediarySwiftCode || null,
      }] : [],
      retentions: (dto.retentions || []).map((r) => ({
        status: r.status,
        effectiveDate: r.effectiveDate,
        regulatoryEntity: r.regulatoryEntity,
        retentionType: r.retentionType,
        retentionCode: r.retentionCode,
      })),
    });

    this.logger.log(
      `Proveedor creado: ${supplier.supplierCode} (id: ${supplier.id})`,
    );

    return supplier;
  }

}
