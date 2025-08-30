import type { Persona } from './types.js';

/**
 * Decide la aprobación de un préstamo según reglas de negocio.
 * Reglas:
 * 1) estudiante => NO se aprueba (aunque no tenga deudas)
 * 2) empleado => SÍ se aprueba (aunque tenga deudas)
 * 3) retirado => SÍ si no tiene deudas
 * 4) retirado => NO si tiene deudas
 * @throws Error si los campos de la persona son inválidos.
 */
export function puedeAprobarPrestamo(persona: Persona): boolean {
  if (!persona || typeof persona !== 'object') {
    throw new TypeError('persona debe ser un objeto válido');
  }
  const { edad, ocupacion, tieneDeudas } = persona as any;

  if (typeof edad !== 'number' || !Number.isFinite(edad)) {
    throw new TypeError('edad debe ser un número finito');
  }
  if (edad < 0) {
    throw new RangeError('edad no puede ser negativa');
  }

  if (ocupacion !== 'estudiante' && ocupacion !== 'empleado' && ocupacion !== 'retirado') {
    throw new TypeError("ocupacion inválida; debe ser 'estudiante' | 'empleado' | 'retirado'");
  }
  if (typeof tieneDeudas !== 'boolean') {
    throw new TypeError('tieneDeudas debe ser booleano');
  }

  switch (ocupacion) {
    case 'estudiante':
      return false;
    case 'empleado':
      return true;
    case 'retirado':
      return !tieneDeudas;
    default:
      // Type guard completeness
      throw new Error('ocupacion no manejada');
  }
}
