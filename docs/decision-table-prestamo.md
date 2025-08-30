# Tabla de decisiones — `puedeAprobarPrestamo`

Condiciones:
1. Si la persona es **estudiante** → **NO** se aprueba, aunque no tenga deudas.
2. Si la persona es **empleado** → **SÍ** se aprueba, aunque tenga deudas.
3. Si la persona es **retirado** → **SÍ** se aprueba **si no** presenta deudas.
4. Si la persona es **retirado** → **NO** se aprueba **si** presenta deudas.

## Tabla
| # | ocupacion  | tieneDeudas | Resultado esperado |
|---|------------|-------------|--------------------|
| 1 | estudiante | false       | **false**          |
| 2 | estudiante | true        | **false**          |
| 3 | empleado   | false       | **true**           |
| 4 | empleado   | true        | **true**           |
| 5 | retirado   | false       | **true**           |
| 6 | retirado   | true        | **false**          |

## Notas de validación
- Se valida `edad >= 0`, `ocupacion ∈ {estudiante, empleado, retirado}`, `tieneDeudas` booleano. En caso contrario, la función lanza error.
