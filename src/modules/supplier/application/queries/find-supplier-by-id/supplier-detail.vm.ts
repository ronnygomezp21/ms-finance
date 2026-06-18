// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-002-consulta-proveedores.md
//  | ticket: #002 | model: claude-opus-4-6]
import { Exclude, Expose, Type } from 'class-transformer';

// ── Nested VMs ──

class CatalogValueVm {
  @Expose() id!: number;
  @Expose() name!: string;
}

@Exclude()
class ContactVm {
  @Expose() id!: string;
  @Expose() contactType!: string;
  @Expose() name!: string | null;
  @Expose() phoneType!: string | null;
  @Expose() phoneNumber!: string | null;
  @Expose() email1!: string;
  @Expose() email2!: string | null;
}

@Exclude()
class ThirdPartyAccountVm {
  @Expose() id!: string;
  @Expose() beneficiary!: string;
  @Expose() identificationType!: string;
  @Expose() paymentId!: string;
  @Expose() bankName!: string;
  @Expose() accountType!: string;
  @Expose() accountNumber!: string;
}

@Exclude()
class ExternalPaymentVm {
  @Expose() id!: string;
  @Expose() swiftCode!: string;
  @Expose() shippingCosts!: string;
  @Expose() reference!: string;
  @Expose() relationship!: string;
  @Expose() hasIntermediaryBank!: boolean;
  @Expose() intermediarySwiftCode!: string | null;
}

@Exclude()
class RetentionVm {
  @Expose() id!: string;
  @Expose() status!: string;
  @Expose() effectiveDate!: string;
  @Expose() regulatoryEntity!: string;
  @Expose() retentionType!: string;
  @Expose() retentionCode!: string;
}

// ── ViewModel principal ──

@Exclude()
export class SupplierDetailVm {
  // Datos generales
  @Expose() id!: string;
  @Expose() supplierCode!: string;
  @Expose() name!: string;
  @Expose() commercialName!: string | null;

  @Expose() @Type(() => CatalogValueVm)
  contributorType!: CatalogValueVm;

  @Expose() @Type(() => CatalogValueVm)
  identificationType!: CatalogValueVm;

  @Expose() identification!: string;

  @Expose() @Type(() => CatalogValueVm)
  frequency!: CatalogValueVm;

  @Expose() status!: string;

  @Expose() @Type(() => CatalogValueVm)
  residency!: CatalogValueVm;

  @Expose() @Type(() => CatalogValueVm)
  classification!: CatalogValueVm;

  @Expose() @Type(() => CatalogValueVm)
  country!: CatalogValueVm;

  @Expose() @Type(() => CatalogValueVm)
  activityType!: CatalogValueVm;

  // Condicionales residencia
  @Expose() @Type(() => CatalogValueVm)
  province!: CatalogValueVm | null;

  @Expose() residentPaymentType!: string | null;
  @Expose() fiscalRegimeType!: string | null;
  @Expose() applyDoubleTaxation!: boolean | null;
  @Expose() applyLegalRegulations!: boolean | null;

  // Dirección
  @Expose() fiscalAddress!: string;

  @Expose() @Type(() => CatalogValueVm)
  city!: CatalogValueVm;

  @Expose() email!: string;
  @Expose() phoneType!: string | null;
  @Expose() phoneNumber!: string | null;

  // Fiscales
  @Expose() taxpayerCategory!: string | null;
  @Expose() largeTaxpayer!: boolean;
  @Expose() nonProfit!: boolean;
  @Expose() qualifiedArtisan!: boolean;
  @Expose() accountingRequired!: boolean;
  @Expose() serviceType!: string[] | null;
  @Expose() goodType!: string[] | null;

  // Bancarios
  @Expose() @Type(() => CatalogValueVm)
  paymentMethod!: CatalogValueVm;

  @Expose() paymentDays!: number;

  @Expose() @Type(() => CatalogValueVm)
  bankCountry!: CatalogValueVm | null;

  @Expose() currency!: string;
  @Expose() bankIdClassifier!: string;
  @Expose() bankName!: string | null;
  @Expose() accountType!: string | null;
  @Expose() accountNumber!: string | null;
  @Expose() accountHolder!: string | null;
  @Expose() paymentId!: string | null;
  @Expose() paymentIdType!: string | null;
  @Expose() thirdPartyPayment!: boolean;
  @Expose() externalPayment!: boolean;
  @Expose() paymentEmail1!: string;
  @Expose() paymentEmail2!: string | null;

  // Cupo
  @Expose() quotaAssigned!: number;
  @Expose() totalBilled!: number;
  @Expose() quotaBalance!: number;

  // Auditoría
  @Expose() createdBy!: string;
  @Expose() createdAt!: Date;
  @Expose() updatedAt!: Date;

  // ── Relaciones ──
  @Expose() @Type(() => ContactVm)
  contacts!: ContactVm[];

  @Expose() @Type(() => ThirdPartyAccountVm)
  thirdPartyAccounts!: ThirdPartyAccountVm[];

  @Expose() @Type(() => ExternalPaymentVm)
  externalPayments!: ExternalPaymentVm[];

  @Expose() @Type(() => RetentionVm)
  retentions!: RetentionVm[];
}
