import { puedeAprobarPrestamo } from '../src/domain/prestamo';
import type { Persona } from '../src/domain/types';

describe('puedeAprobarPrestamo', () => {
  const base: Omit<Persona, 'ocupacion'> = { edad: 30, tieneDeudas: false };

  it('estudiante sin deudas NO se aprueba', () => {
    const p: Persona = { ...base, ocupacion: 'estudiante' };
    expect(puedeAprobarPrestamo(p)).toBe(false);
  });

  it('estudiante con deudas NO se aprueba', () => {
    const p: Persona = { edad: 22, tieneDeudas: true, ocupacion: 'estudiante' };
    expect(puedeAprobarPrestamo(p)).toBe(false);
  });

  it('empleado sin deudas SÍ se aprueba', () => {
    const p: Persona = { ...base, ocupacion: 'empleado', tieneDeudas: false };
    expect(puedeAprobarPrestamo(p)).toBe(true);
  });

  it('empleado con deudas SÍ se aprueba', () => {
    const p: Persona = { edad: 40, ocupacion: 'empleado', tieneDeudas: true };
    expect(puedeAprobarPrestamo(p)).toBe(true);
  });

  it('retirado sin deudas SÍ se aprueba', () => {
    const p: Persona = { edad: 70, ocupacion: 'retirado', tieneDeudas: false };
    expect(puedeAprobarPrestamo(p)).toBe(true);
  });

  it('retirado con deudas NO se aprueba', () => {
    const p: Persona = { edad: 70, ocupacion: 'retirado', tieneDeudas: true };
    expect(puedeAprobarPrestamo(p)).toBe(false);
  });

  // ===== Validaciones de entrada =====
  it('lanza error si edad es negativa', () => {
    const p: any = { edad: -1, ocupacion: 'empleado', tieneDeudas: false };
    expect(() => puedeAprobarPrestamo(p)).toThrow();
  });

  it('lanza error si edad es NaN', () => {
    const p: any = { edad: NaN, ocupacion: 'empleado', tieneDeudas: false };
    expect(() => puedeAprobarPrestamo(p)).toThrow();
  });

  it('lanza error si ocupacion es inválida', () => {
    const p: any = { edad: 30, ocupacion: 'freelancer', tieneDeudas: false };
    expect(() => puedeAprobarPrestamo(p)).toThrow();
  });

  it('lanza error si tieneDeudas no es booleano', () => {
    const p: any = { edad: 30, ocupacion: 'empleado', tieneDeudas: 'no' };
    expect(() => puedeAprobarPrestamo(p)).toThrow();
  });

  it('lanza error si persona no es objeto válido', () => {
    expect(() => puedeAprobarPrestamo(null as any)).toThrow();
    expect(() => puedeAprobarPrestamo(undefined as any)).toThrow();
    expect(() => puedeAprobarPrestamo(123 as any)).toThrow();
  });

  // ===== Nuevos casos para 100% =====
  it('menor de edad NUNCA se aprueba', () => {
    const p: Persona = { edad: 17, ocupacion: 'empleado', tieneDeudas: false };
    expect(puedeAprobarPrestamo(p)).toBe(false);
  });

  it('lanza error si ocupacion es undefined', () => {
    const p: any = { edad: 30, tieneDeudas: false };
    expect(() => puedeAprobarPrestamo(p)).toThrow();
  });

  it('lanza error si tieneDeudas es undefined', () => {
    const p: any = { edad: 30, ocupacion: 'empleado' };
    expect(() => puedeAprobarPrestamo(p)).toThrow();
  });
});
