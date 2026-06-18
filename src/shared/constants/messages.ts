// [AI-GENERATED | skill: ms-new-skill | ticket: N/A | model: claude-opus-4-6]
export const MESSAGES = {
  // Respuestas exitosas
  OK_200: 'Proceso exitoso',
  CREATED_201: 'Registro creado exitosamente',

  // Errores generales
  ERR_400: 'Solicitud incorrecta',
  ERR_401: 'No autorizado — header x-info-user requerido',
  ERR_403: 'Acceso denegado',
  ERR_404: 'Registro no encontrado',
  ERR_409: 'Conflicto — el registro ya existe',
  ERR_500: 'Error interno del servidor',

  // Errores de paginación
  PAGE_REQUIRED:
    "El parámetro 'page' es obligatorio y debe ser un número entero",
  LIMIT_REQUIRED:
    "El parámetro 'limit' es obligatorio y debe ser un número entero",

  // Dominio: Proveedor
  SUPPLIER_NOT_FOUND: 'Proveedor no encontrado',
  SUPPLIER_ALREADY_EXISTS:
    'Ya existe un proveedor con esa identificación',
  SUPPLIER_DUPLICATE_TEN_DIGITS:
    'Ya existe un proveedor con los mismos 10 primeros dígitos de identificación',
  SUPPLIER_INVALID_RUC:
    'El RUC proporcionado no es válido (dígito verificador incorrecto)',
  SUPPLIER_CREATED: 'Proveedor creado exitosamente',
  SUPPLIER_NAME_DUPLICATE:
    'Ya existe un proveedor con un nombre similar',
  SUPPLIER_SPECIAL_CHARS:
    'El nombre del proveedor no debe contener caracteres especiales (.,_:$)',
  SUPPLIER_IDENTIFICATION_MISMATCH:
    'El tipo de identificación no corresponde con el tipo de persona y residencia del proveedor',
  SUPPLIER_CONTACT_EMAIL_REQUIRED: // [BUGFIX #005]
    'Debe existir al menos un contacto con correo electrónico registrado',
  SUPPLIER_CONTACT_EMAIL_DUPLICATE: // [BUGFIX #005]
    'El correo electrónico del contacto ya se encuentra registrado por otro proveedor',
  SUPPLIER_UPDATED: 'Proveedor actualizado exitosamente',
  SUPPLIER_STATUS_CHANGED: 'Estado del proveedor actualizado',
  SUPPLIER_IDENTIFICATION_NOT_EDITABLE:
    'Los campos de identificación (identification, identificationType) no son editables',

  // Dominio: Reinicio de cupos
  QUOTA_RESET_SUCCESS: 'Reinicio de cupos ejecutado exitosamente',
  QUOTA_RESET_ALREADY_EXECUTED:
    'El reinicio de cupos ya fue ejecutado para este año',

  // Dominio: Auditoría
  AUDIT_REASON_REQUIRED: 'El motivo del cambio es obligatorio',
} as const;
