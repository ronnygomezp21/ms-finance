// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-003-modificacion-proveedor.md
//  | ticket: #003 | model: claude-opus-4-6]
import { BadRequestException } from '@nestjs/common';
import { MESSAGES } from '../../../../shared/constants/messages';

interface IdentificationTypeRulesInput {
  contributorType: { name: string };
  residency: { name: string };
  identificationType: { name: string };
}

/**
 * Valida la combinación contributorType × residency × identificationType.
 * Extraída como helper compartido para ser usada por CreateSupplierHandler y UpdateSupplierHandler.
 *
 * - Persona Natural Nacional → RUC y/o Cédula
 * - Persona Jurídica Nacional → Solo RUC
 * - Natural/Jurídica Extranjera → Solo Pasaporte
 */
export function validateIdentificationTypeRules(
  input: IdentificationTypeRulesInput,
): void {
  const contributor = input.contributorType.name.toLowerCase();
  const residency = input.residency.name.toLowerCase();
  const idType = input.identificationType.name.toLowerCase();

  if (residency === 'extranjero') {
    if (idType !== 'pasaporte') {
      throw new BadRequestException(
        MESSAGES.SUPPLIER_IDENTIFICATION_MISMATCH,
      );
    }
    return;
  }

  // Nacional
  if (
    contributor === 'persona jurídica' ||
    contributor === 'persona juridica'
  ) {
    if (idType !== 'ruc') {
      throw new BadRequestException(
        MESSAGES.SUPPLIER_IDENTIFICATION_MISMATCH,
      );
    }
  } else {
    // Persona Natural Nacional → RUC o Cédula
    if (idType !== 'ruc' && idType !== 'cédula' && idType !== 'cedula') {
      throw new BadRequestException(
        MESSAGES.SUPPLIER_IDENTIFICATION_MISMATCH,
      );
    }
  }
}
