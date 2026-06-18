// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-001-alta-proveedor.md
//  | ticket: #001 | model: claude-opus-4-6]
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
  ValidateIf,
  ValidateNested,
} from 'class-validator';

// ── Nested DTOs para CatalogValue y relaciones ──

export class CatalogValueDto {
  @IsNumber()
  id!: number;

  @IsString()
  @IsNotEmpty()
  name!: string;
}

export class CreateContactDto {
  @IsString()
  @IsNotEmpty()
  contactType!: string;

  @IsString()
  @IsOptional()
  name?: string;

  @IsString() // [BUGFIX #002 | skill: ms-bugfix-skill]
  @IsOptional()
  @MaxLength(100)
  position?: string;

  @IsString()
  @IsOptional()
  phoneType?: string;

  @ValidateIf((o) => o.phoneType != null && o.phoneType !== '')
  @IsString()
  @IsNotEmpty()
  phoneNumber?: string;

  @IsEmail()
  @IsNotEmpty()
  email1!: string;

  @IsEmail()
  @IsOptional()
  email2?: string;
}

export class CreateThirdPartyDto {
  @IsString()
  @IsNotEmpty()
  beneficiary!: string;

  @IsString()
  @IsNotEmpty()
  identificationType!: string;

  @IsString()
  @IsNotEmpty()
  paymentId!: string;

  @IsString()
  @IsNotEmpty()
  bankName!: string;

  @IsString()
  @IsNotEmpty()
  accountType!: string;

  @IsString()
  @IsNotEmpty()
  accountNumber!: string;
}

export class CreateExternalPaymentDto {
  @IsString()
  @IsNotEmpty()
  swiftCode!: string;

  @IsString()
  @IsNotEmpty()
  shippingCosts!: string;

  @IsString()
  @IsNotEmpty()
  reference!: string;

  @IsString()
  @IsNotEmpty()
  relationship!: string;

  @IsBoolean()
  hasIntermediaryBank!: boolean;

  @ValidateIf((o) => o.hasIntermediaryBank === true)
  @IsString()
  @IsNotEmpty()
  intermediarySwiftCode?: string;
}

export class CreateRetentionDto {
  @IsString()
  @IsNotEmpty()
  status!: string;

  @IsString()
  @IsNotEmpty()
  effectiveDate!: string;

  @IsString()
  @IsNotEmpty()
  regulatoryEntity!: string;

  @IsString()
  @IsNotEmpty()
  retentionType!: string;

  @IsString()
  @IsNotEmpty()
  retentionCode!: string;
}

// ── DTO principal ──

export class CreateSupplierDto {
  // ── Datos generales ──

  @IsString()
  @MinLength(3)
  @MaxLength(300)
  @Matches(/^[^.,_:$]+$/, {
    message:
      'El nombre del proveedor no debe contener caracteres especiales (.,_:$)',
  })
  name!: string;

  @IsString()
  @IsOptional()
  @MaxLength(200)
  commercialName?: string;

  @IsObject()
  @ValidateNested()
  @Type(() => CatalogValueDto)
  contributorType!: CatalogValueDto;

  @IsObject()
  @ValidateNested()
  @Type(() => CatalogValueDto)
  identificationType!: CatalogValueDto;

  @IsString()
  @IsNotEmpty()
  @MaxLength(40)
  identification!: string;

  @IsObject()
  @ValidateNested()
  @Type(() => CatalogValueDto)
  frequency!: CatalogValueDto;

  @IsObject()
  @ValidateNested()
  @Type(() => CatalogValueDto)
  residency!: CatalogValueDto;

  @IsObject()
  @ValidateNested()
  @Type(() => CatalogValueDto)
  classification!: CatalogValueDto;

  @IsObject()
  @ValidateNested()
  @Type(() => CatalogValueDto)
  country!: CatalogValueDto;

  @IsObject()
  @ValidateNested()
  @Type(() => CatalogValueDto)
  activityType!: CatalogValueDto;

  // ── Condicionales por residencia ──

  @ValidateIf((o) => o.residency?.name === 'Nacional')
  @IsObject()
  @ValidateNested()
  @Type(() => CatalogValueDto)
  province?: CatalogValueDto;

  @ValidateIf((o) => o.residency?.name === 'Extranjero')
  @IsString()
  @IsNotEmpty()
  residentPaymentType?: string;

  @ValidateIf((o) => o.residency?.name === 'Extranjero')
  @IsString()
  @IsNotEmpty()
  fiscalRegimeType?: string;

  @ValidateIf((o) => o.residency?.name === 'Extranjero')
  @IsBoolean()
  applyDoubleTaxation?: boolean;

  @ValidateIf((o) => o.residency?.name === 'Extranjero')
  @IsBoolean()
  applyLegalRegulations?: boolean;

  // ── Dirección y contacto ──

  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  fiscalAddress!: string;

  @IsString() // [BUGFIX #001 | skill: ms-bugfix-skill]
  @IsNotEmpty()
  @MaxLength(150)
  city!: string;

  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @IsString()
  @IsOptional()
  phoneType?: string;

  @ValidateIf((o) => o.phoneType != null && o.phoneType !== '')
  @IsString()
  @IsNotEmpty()
  phoneNumber?: string;

  // ── Datos fiscales nacionales ──

  @ValidateIf((o) => o.residency?.name === 'Nacional')
  @IsString()
  @IsNotEmpty()
  taxpayerCategory?: string;

  @IsBoolean()
  @IsOptional()
  largeTaxpayer?: boolean;

  @IsBoolean()
  @IsOptional()
  nonProfit?: boolean;

  @IsBoolean()
  @IsOptional()
  qualifiedArtisan?: boolean;

  @IsBoolean()
  @IsOptional()
  accountingRequired?: boolean;

  // ── Tipo de actividad (jsonb arrays) ──

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  serviceType?: string[];

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  goodType?: string[];

  // ── Datos bancarios ──

  @IsObject()
  @ValidateNested()
  @Type(() => CatalogValueDto)
  paymentMethod!: CatalogValueDto;

  @IsNumber()
  @IsOptional()
  paymentDays?: number;

  @IsObject()
  @ValidateNested()
  @Type(() => CatalogValueDto)
  @IsOptional()
  bankCountry?: CatalogValueDto;

  @IsString()
  @IsOptional()
  currency?: string;

  @IsString()
  @IsOptional()
  bankIdClassifier?: string;

  @ValidateIf((o) => o.paymentMethod?.name === 'Transferencia')
  @IsString()
  @IsNotEmpty()
  bankName?: string;

  @ValidateIf((o) => o.paymentMethod?.name === 'Transferencia')
  @IsString()
  @IsNotEmpty()
  accountType?: string;

  @ValidateIf((o) => o.paymentMethod?.name === 'Transferencia')
  @IsString()
  @IsNotEmpty()
  accountNumber?: string;

  @ValidateIf((o) => o.paymentMethod?.name === 'Transferencia')
  @IsString()
  @IsNotEmpty()
  accountHolder?: string;

  @IsString()
  @IsOptional()
  paymentId?: string;

  @IsString()
  @IsOptional()
  paymentIdType?: string;

  @IsBoolean()
  @IsOptional()
  thirdPartyPayment?: boolean;



  @IsEmail()
  @IsNotEmpty()
  paymentEmail1!: string;

  @IsEmail()
  @IsOptional()
  paymentEmail2?: string;

  // ── Cupo ──

  @IsNumber()
  @IsOptional()
  quotaAssigned?: number;

  // ── Relaciones ──

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateContactDto)
  @ArrayMinSize(1)
  contacts!: CreateContactDto[];

  @ValidateIf((o) => o.thirdPartyPayment === true) // [BUGFIX #003 | skill: ms-bugfix-skill]
  @IsObject()
  @ValidateNested()
  @Type(() => CreateThirdPartyDto)
  thirdPartyAccount?: CreateThirdPartyDto;

  @IsOptional() // [BUGFIX #004 | skill: ms-bugfix-skill]
  @IsObject()
  @ValidateNested()
  @Type(() => CreateExternalPaymentDto)
  externalPayment?: CreateExternalPaymentDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateRetentionDto)
  @IsOptional()
  retentions?: CreateRetentionDto[];
}
