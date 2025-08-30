# Clases de equivalencia — `esMayorDeEdad`

## Dominio y salidas
- **Entrada válida**: número finito `>= 0`
- **Entrada inválida**: número negativo, `NaN`, `null`, `undefined`, tipo no numérico

## Clases de equivalencia
| ID | Clase (entrada)                  | Representantes           | Salida esperada |
|----|----------------------------------|--------------------------|-----------------|
| V1 | `0 <= edad < 18`                 | 0, 1, 5, **17**          | `false`         |
| V2 | `edad >= 18`                     | **18**, 25, 80           | `true`          |
| I1 | `edad < 0`                       | -1, -10                  | **Error**       |
| I2 | `edad = NaN`                     | `NaN`                    | **Error**       |
| I3 | `edad = null | undefined`        | `null`, `undefined`      | **Error**       |
| I4 | `edad` no numérico               | `'18'`, `{}`, `[]`       | **Error**       |

## Pruebas de frontera
- Borde inferior de mayoría: **17** ⇒ `false`
- Borde de corte: **18** ⇒ `true`
