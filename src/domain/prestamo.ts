// src/domain/prestamo.ts
import { esMayorDeEdad } from './mayor-edad';
import type { Persona } from './types';

function assertPersona(p: any): asserts p is Persona {
  if (!p || typeof p !== 'object') {
    throw new Error('Persona inválida');
  }

  const { edad, ocupacion, tieneDeudas } = p as Partial<Persona>;

  if (typeof edad !== 'number' || !Number.isFinite(edad) || edad < 0) {
    throw new Error('Edad inválida');
  }

  // No validamos contra un conjunto cerrado aquí para poder cubrir el `default` del switch.
  if (typeof ocupacion !== 'string') {
    throw new Error('Ocupación requerida');
  }

  if (typeof tieneDeudas !== 'boolean') {
    throw new Error('tieneDeudas debe ser booleano');
  }
}

export function puedeAprobarPrestamo(p: Persona): boolean {
  assertPersona(p);

  // Regla 1: Debe ser mayor de edad
  if (!esMayorDeEdad(p.edad)) {
    return false;
  }

  // Regla 2: Según ocupación
  switch (p.ocupacion) {
    case 'estudiante':
      return false; // nunca se aprueba
    case 'empleado':
      return true;  // siempre se aprueba
    case 'retirado':
      return !p.tieneDeudas; // sin deudas sí, con deudas no
    default:
      // Ocupación no contemplada
      throw new Error('Ocupación inválida');
  }
}
