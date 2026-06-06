# Contrato de errores HTTP (v1)

## Descripción

Documenta en AGENTS.md el shape único de error `{ code, message }`, códigos HTTP y tabla de casos límite alineada.

## Cuándo usar

- Fin del Paso 1, antes del scaffold.
- Cuando backend y frontend deban compartir `ApiError` desde el inicio.

## Modo recomendado

**Agent mode**

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Opus 4.8** | Contratos HTTP requieren precisión en códigos, tablas y alineación casos límite ↔ ApiError. |
| **Sonnet 4.6** | Alternativa más rápida si el contrato es mínimo v1 y ya tienes borrador claro. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@AGENTS.md` | Documento a ampliar |
| `@.cursor/rules/backend-java.mdc` | @ControllerAdvice + record |
| `@.cursor/rules/frontend-angular.mdc` | Interface ApiError, sin any |

## Prompt

```
@AGENTS.md @.cursor/rules/backend-java.mdc @.cursor/rules/frontend-angular.mdc

Tarea: añadir el contrato mínimo de errores HTTP en AGENTS.md (solo gobernanza, sin código de aplicación).

Inserta sección "## Contrato de errores HTTP (v1)" con:

1. Shape único: { "code": "...", "message": "..." }
2. Tabla HTTP + code:
   - 400 VALIDATION_ERROR — @Valid, JSON malformado
   - 422 DIVISION_BY_ZERO — divisor cero en / o %
   - 422 OVERFLOW — resultado no finito
   - 422 INVALID_OPERATOR — operador no soportado
3. Ejemplos JSON (división por cero, validación)
4. Notas backend (@ControllerAdvice + record) y frontend (ApiError, sin any)
5. Actualizar tabla "Casos límite" para alinear códigos (sin "400 o 422" ambiguo)

Modifica SOLO AGENTS.md.
NO generes Java ni TypeScript.

Al terminar, resume la sección añadida y la tabla final HTTP + code.
```
