# Proyecto: Mayoría de Edad y Aprobación de Préstamos (TypeScript + Jest)

Este proyecto implementa dos funciones con sus respectivas **tablas de prueba** y **pruebas unitarias con 100% de cobertura**:

- `esMayorDeEdad(edad: number): boolean`
- `puedeAprobarPrestamo(persona: Persona): boolean`

## Requisitos técnicos
- Node.js 18+
- Jest + ts-jest
- TypeScript 5+

## Estructura
```text
/src
  /domain
    mayor-edad.ts
    prestamo.ts
    types.ts
/tests
  mayor-edad.spec.ts
  prestamo.spec.ts
/docs
  equivalencias-mayor-edad.md
  decision-table-prestamo.md
  ENTREGA-URLS.md
jest.config.ts
package.json
tsconfig.json
README.md
```

## Scripts
```bash
npm install
npm test
npm run test:cov
npm run build
```

## Notas de validación de entradas
- `esMayorDeEdad` lanza error ante entradas inválidas: números negativos, `NaN`, `null`, `undefined` o no numéricos.
- `puedeAprobarPrestamo` valida que:
  - `edad` sea número finito `>= 0`,
  - `ocupacion` ∈ {`'estudiante' | 'empleado' | 'retirado'`},
  - `tieneDeudas` sea booleano.
  En caso contrario **lanza error**.

## Cobertura
Se exige el 100% de cobertura para líneas, ramas, funciones y sentencias en `src/domain/*`.
Ejecuta:
```bash
npm run test:cov
```

## Video (PiP) y entrega
- Graba un video de 4–8 minutos mostrando **cámara todo el tiempo**, explica funciones, muestra las **tablas** en `/docs` y ejecuta `npm run test:cov`.
- Completa `/docs/ENTREGA-URLS.md` con el enlace del repo y del video (YouTube no listado o Drive/OneDrive con acceso de lectura) y expórtalo a PDF para tu entrega final.
