import { esMayorDeEdad } from '../src/domain/mayor-edad';

describe('esMayorDeEdad', () => {
  it('retorna false para 0', () => {
    expect(esMayorDeEdad(0)).toBe(false);
  });

  it('retorna false para 17 (frontera inferior)', () => {
    expect(esMayorDeEdad(17)).toBe(false);
  });

  it('retorna true para 18 (frontera de corte)', () => {
    expect(esMayorDeEdad(18)).toBe(true);
  });

  it('retorna true para 25', () => {
    expect(esMayorDeEdad(25)).toBe(true);
  });

  it('lanza error para números negativos', () => {
    expect(() => esMayorDeEdad(-1 as any)).toThrow();
  });

  it('lanza error para NaN', () => {
    expect(() => esMayorDeEdad(NaN as any)).toThrow();
  });

  it('lanza error para null', () => {
    expect(() => esMayorDeEdad(null as any)).toThrow();
  });

  it('lanza error para undefined', () => {
    expect(() => esMayorDeEdad(undefined as any)).toThrow();
  });

  it('lanza error para no numéricos', () => {
    expect(() => esMayorDeEdad('18' as any)).toThrow();
    expect(() => esMayorDeEdad({} as any)).toThrow();
    expect(() => esMayorDeEdad([] as any)).toThrow();
  });
});
