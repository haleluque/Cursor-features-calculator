# Alinear rutas API en rules

## Descripción

Unifica las rutas de ejemplo en `backend-java.mdc` y `frontend-angular.mdc` con `AGENTS.md` (`/api/calculator/...` en lugar de `/api/calculate`).

## Cuándo usar

- Tras crear rules y AGENTS.md si los ejemplos divergen.
- Antes del scaffold para evitar drift en paths.

## Modo recomendado

**Agent mode**

## Modelos recomendados

| Modelo | Por qué |
|--------|---------|
| **Sonnet 4.6** | Ediciones acotadas en `.mdc` con búsqueda/reemplazo fiable de rutas y ejemplos. |
| **Codex 5.3** | Muy eficaz en cambios mecánicos en snippets de código dentro de rules. |

## Recursos

| Recurso | Uso |
|---------|-----|
| `@AGENTS.md` | Fuente de verdad de rutas |
| `@.cursor/rules/backend-java.mdc` | Ejemplos Java |
| `@.cursor/rules/frontend-angular.mdc` | Ejemplos Angular/HttpClient |

## Prompt

```
@AGENTS.md @.cursor/rules/backend-java.mdc @.cursor/rules/frontend-angular.mdc

Tarea: alinear las rutas API en las project rules con AGENTS.md.

Fuente de verdad: AGENTS.md — todas las rutas bajo `/api/calculator/...`:
  - POST /api/calculator/evaluate
  - GET  /api/calculator/history
  - POST /api/calculator/history (fuera de v1 — no implementar)

Problema típico:
  - backend-java.mdc o frontend-angular.mdc usan `/api/calculate` en ejemplos

Acciones:
1. Actualiza SOLO los ejemplos de código en:
   - `.cursor/rules/backend-java.mdc`
   - `.cursor/rules/frontend-angular.mdc`
2. Cambia rutas a `/api/calculator/...` coherentes con AGENTS.md
3. Añade una línea breve en cada rule: "Rutas canónicas: ver AGENTS.md (`/api/calculator/...`)"
4. NO modifiques AGENTS.md ni la skill si ya están correctos
5. NO generes código de aplicación

Al terminar, confirma que no queda ningún `/api/calculate` en .cursor/rules/.
```
