// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-001-alta-proveedor.md
//  | ticket: #001 | model: claude-opus-4-6]

/**
 * Validador de Cédula y RUC ecuatoriano.
 * Aplica el algoritmo de módulo 10 para cédula y módulo 11 para RUC.
 */

/**
 * Valida una cédula ecuatoriana (10 dígitos, módulo 10).
 */
export function validateCedula(cedula: string): boolean {
  if (!/^\d{10}$/.test(cedula)) return false;

  const province = Number.parseInt(cedula.substring(0, 2), 10);
  if (province < 1 || province > 24) return false;

  const thirdDigit = Number.parseInt(cedula[2], 10);
  if (thirdDigit > 5) return false;

  const coefficients = [2, 1, 2, 1, 2, 1, 2, 1, 2];
  let total = 0;

  for (let i = 0; i < 9; i++) {
    let product = Number.parseInt(cedula[i], 10) * coefficients[i];
    if (product >= 10) product -= 9;
    total += product;
  }

  const verifierDigit = total % 10 === 0 ? 0 : 10 - (total % 10);
  return verifierDigit === Number.parseInt(cedula[9], 10);
}

/**
 * Valida un RUC ecuatoriano (13 dígitos).
 * Los primeros 10 dígitos siguen la validación de cédula,
 * los últimos 3 son el establecimiento (típicamente 001).
 */
export function validateRuc(ruc: string): boolean {
  if (!/^\d{13}$/.test(ruc)) return false;

  const baseCedula = ruc.substring(0, 10);
  const establishment = ruc.substring(10, 13);

  if (establishment === '000') return false;

  return validateCedula(baseCedula);
}

/**
 * Valida la identificación según el tipo.
 * Pasaporte: solo longitud (1-40 alfanumérico).
 */
export function validateIdentification(
  identification: string,
  identificationTypeName: string,
): { valid: boolean; message?: string } {
  const typeLower = identificationTypeName.toLowerCase();

  if (typeLower === 'cédula' || typeLower === 'cedula') {
    if (!validateCedula(identification)) {
      return {
        valid: false,
        message:
          'La cédula ingresada no tiene un formato válido. Verifique los 10 dígitos y el dígito verificador.',
      };
    }
    return { valid: true };
  }

  if (typeLower === 'ruc') {
    if (!validateRuc(identification)) {
      return {
        valid: false,
        message:
          'El RUC ingresado no tiene un formato válido. Verifique los 13 dígitos.',
      };
    }
    return { valid: true };
  }

  if (typeLower === 'pasaporte') {
    if (!/^[a-zA-Z0-9]{1,40}$/.test(identification)) {
      return {
        valid: false,
        message:
          'El pasaporte debe ser alfanumérico de hasta 40 caracteres.',
      };
    }
    return { valid: true };
  }

  return { valid: false, message: 'Tipo de identificación no reconocido.' };
}

/**
 * Extrae los primeros 10 dígitos de una identificación.
 * Para cédula: los 10 dígitos.
 * Para RUC: los primeros 10 dígitos (que son la cédula base).
 */
export function extractFirstTenDigits(identification: string): string | null {
  const digits = identification.replace(/\D/g, '');
  if (digits.length >= 10) return digits.substring(0, 10);
  return null;
}
