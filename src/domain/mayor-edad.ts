/**
 * Determina si una persona es mayor de edad.
 * @param edad Número de años cumplidos.
 * @returns `true` si `edad >= 18`, `false` si `0 <= edad < 18`.
 * @throws {TypeError|RangeError} si la entrada es inválida (no numérica, NaN, negativa, null o undefined).
 */
export function esMayorDeEdad(edad: number): boolean {
  if (edad === null as any || edad === undefined as any) {
    throw new TypeError('edad no puede ser null ni undefined');
  }
  if (typeof edad !== 'number' || !Number.isFinite(edad)) {
    throw new TypeError('edad debe ser un número finito');
  }
  if (edad < 0) {
    throw new RangeError('edad no puede ser negativa');
  }
  return edad >= 18;
}
