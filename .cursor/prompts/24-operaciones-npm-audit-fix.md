# npm audit — corregir vulnerabilidades

## Descripción

Ejecuta `npm audit` en el frontend, analiza vulnerabilidades high/critical y aplica fixes sin romper Angular 17.

## Cuándo usar

- Tras `npm install` en `calculator-frontend/`.
- Cuando el audit reporta muchas vulnerabilidades en dependencias de `@angular-devkit` o transitivas.

## Modo recomendado

**Agent mode**

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Codex 5.3** | Analiza `npm audit`, propone upgrades compatibles con Angular 17 y ejecuta fixes. |
| **Sonnet 4.6** | Evalúa trade-offs de breaking changes en dependencias transitivas. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@calculator-frontend/package.json` | Versiones Angular |
| `npm audit` | Reporte de vulnerabilidades |

## Prompt

```
@calculator-frontend/package.json

En calculator-frontend:
1. Ejecuta npm audit
2. Intenta npm audit fix (sin --force salvo que documentes breaking changes)
3. Si quedan high por Angular CLI/devkit, evalúa bump menor dentro de Angular 17.x o overrides documentados
4. Confirma npm test sigue en verde

Resume: vulnerabilidades antes/después, cambios en package.json/package-lock.json, riesgos de breaking change.
```
